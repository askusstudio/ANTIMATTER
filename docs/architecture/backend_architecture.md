# ANTIMATTER - Node.js & Express Backend Architecture

> [!NOTE]
> This document outlines the production-ready Node.js + Express.js backend architecture. It utilizes Domain-Driven Design (DDD) with an N-Tier approach (Controller -> Service -> Repository) to ensure scalability and maintainability for the PostgreSQL database.

---

## 1. Folder Structure (Domain-Driven Design)

The project is structured by feature/module rather than by technical concern. This prevents the "monolith" from becoming unmanageable as the 20+ modules grow.

```text
antimatter-backend/
├── src/
│   ├── config/              # DB connection (pg), Environment variables
│   ├── core/                # Core utilities (logger, error handlers, AI Orchestrator)
│   ├── middlewares/         # Global middlewares (Auth, RBAC, Error, Rate Limiter)
│   ├── modules/             # Domain modules (The 20 core systems)
│   │   ├── auth/            
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.repository.ts
│   │   │   └── auth.routes.ts
│   │   ├── crm/             # CRM Module (Leads, Deals)
│   │   ├── hr/              # HR Module (Employees, Leaves, Attendance)
│   │   └── finance/         # Finance Module (Invoices, Expenses)
│   ├── app.ts               # Express App initialization
│   └── server.ts            # HTTP Server entry point
├── package.json
└── .env
```

---

## 2. The N-Tier Architecture Pattern

Every request follows a strict unidirectional flow to separate concerns:

1. **Router (`module.routes.ts`):** Defines the HTTP method, endpoint path, and injects middlewares.
2. **Controller (`module.controller.ts`):** Parses the incoming Request (req.body, req.query), passes data to the Service, and formats the HTTP Response. *Contains NO business logic.*
3. **Service (`module.service.ts`):** Contains the core **Business Logic**. It handles validation, calculations (e.g., Payroll), and orchestrates multiple repositories if needed.
4. **Repository (`module.repository.ts`):** The *only* layer allowed to execute raw SQL queries or interact with the PostgreSQL database. Returns raw data to the Service.

---

## 3. Core Middlewares

### `requireAuth` (Authentication)
Validates the JSON Web Token (JWT) sent in the `Authorization` header. If valid, it attaches the `user` object to the Express `req`.

### `tenantContext` (Multi-Tenancy Security)
Extracts the `tenant_id` from the decoded JWT and attaches it to `req.tenant_id`. **Every** repository query must implicitly include `WHERE tenant_id = $1` to prevent cross-tenant data leakage.

### `requirePermission('ACTION_NAME')` (Role-Based Access Control)
Checks the user's role against the `role_permissions` DB table (often cached in Redis for speed). If the user lacks the required permission, it rejects the request with a `403 Forbidden`.

### `errorHandler` (Global Exception Catching)
A centralized Express error middleware that catches all thrown errors from Services/Controllers and formats them into a standard JSON response (`{ error: "CODE", message: "..." }`).

---

## 4. Authentication & RBAC Flow

1. **Login:** User POSTs `/api/v1/auth/login`.
2. **Verification:** `auth.service.ts` hashes the password and compares it against PostgreSQL.
3. **Token Generation:** A JWT is signed containing: `{ userId, tenantId, roleId }`.
4. **Subsequent Requests:** The client attaches the JWT. The `requireAuth` middleware verifies it.
5. **Authorization:** The `requirePermission` middleware ensures the `roleId` is allowed to perform the requested action on the requested module.

---

## 5. Implementation Example (Leads Module)

**`crm/crm.routes.ts`**
```typescript
import { Router } from 'express';
import { createLead } from './crm.controller';
import { requireAuth, requirePermission } from '../../middlewares';

const router = Router();
router.post('/leads', requireAuth, requirePermission('CREATE_LEADS'), createLead);
export default router;
```

**`crm/crm.controller.ts`**
```typescript
export const createLead = async (req, res, next) => {
  try {
    const tenantId = req.user.tenantId; // Injected by auth middleware
    const leadData = req.body;
    const newLead = await LeadService.create(tenantId, leadData);
    res.status(201).json(newLead);
  } catch (error) {
    next(error); // Caught by global errorHandler
  }
};
```

**`crm/crm.service.ts`**
```typescript
export class LeadService {
  static async create(tenantId, data) {
    if (data.value < 0) throw new ValidationError("Lead value cannot be negative.");
    // Business logic...
    return await LeadRepository.insert(tenantId, data);
  }
}
```

**`crm/crm.repository.ts`**
```typescript
export class LeadRepository {
  static async insert(tenantId, data) {
    const query = `
      INSERT INTO leads (tenant_id, company_name, value) 
      VALUES ($1, $2, $3) RETURNING *;
    `;
    const result = await db.query(query, [tenantId, data.company_name, data.value]);
    return result.rows[0];
  }
}
```
