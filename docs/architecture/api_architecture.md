# ANTIMATTER REST API Architecture

> [!NOTE]
> This document outlines the enterprise-grade REST API architecture for the ANTIMATTER platform. All APIs are designed to be stateless, RESTful, and heavily secured using Role-Based Access Control (RBAC) and JSON Web Tokens (JWT).

## Global Architecture Standards

- **Base URL:** `/api/v1`
- **Authentication:** Bearer Token (`Authorization: Bearer <JWT>`)
- **Multi-Tenancy:** The `tenant_id` is automatically inferred from the user's JWT to prevent cross-tenant data leakage. It is **never** passed in the client request body.
- **Pagination Strategy:** Offset/Limit pattern via query params (`?page=1&limit=50`).
- **Standard Error Response:**
  ```json
  {
    "status": 400,
    "error": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": [...]
  }
  ```

---

## 1. Authentication Module

### `POST /auth/login`
- **Description:** Authenticates a user and provisions a JWT.
- **Permissions:** Public
- **Validation Rules:**
  - `email`: Required, must be valid email format.
  - `password`: Required, minimum 8 characters.
- **Request Body:**
  ```json
  { "email": "admin@antimatter.com", "password": "securepassword" }
  ```
- **Response Structure:**
  ```json
  {
    "token": "eyJhbG...",
    "user": { "id": "uuid", "role": "Super Admin", "tenant_id": "uuid" }
  }
  ```

---

## 2. Employees Module

### `GET /employees`
- **Description:** List all employees within the tenant.
- **Permissions:** `READ_EMPLOYEES` (HR Manager, Super Admin)
- **Validation Rules:** Optional query params `department`, `status`.

### `POST /employees`
- **Description:** Onboard a new employee and create their user account.
- **Permissions:** `CREATE_EMPLOYEES` (HR Manager, Super Admin)
- **Validation Rules:**
  - `email`: Required, unique.
  - `department`, `designation`: Required string.
  - `salary`: Optional numeric.
- **Request Body:**
  ```json
  { "first_name": "John", "last_name": "Doe", "email": "john@company.com", "department": "Engineering", "designation": "Backend Dev", "salary": 85000 }
  ```
- **Response Structure:**
  ```json
  { "id": "uuid", "user_id": "uuid", "status": "active" }
  ```

---

## 3. Attendance Module

### `POST /attendance/check-in`
- **Description:** Records an employee's check-in time for the day.
- **Permissions:** `SELF_ATTENDANCE` (All Employees)
- **Validation Rules:** Cannot check in twice on the same date.
- **Request Body:** `{}` (Server uses JWT to identify employee and current timestamp).

### `POST /attendance/check-out`
- **Description:** Records check-out time.
- **Permissions:** `SELF_ATTENDANCE`

### `GET /attendance/report`
- **Description:** Get attendance logs for payroll.
- **Permissions:** `READ_ATTENDANCE_ALL` (HR Manager)
- **Validation Rules:** `start_date` and `end_date` query params required.

---

## 4. Leaves Module

### `POST /leaves/apply`
- **Description:** Employee submits a leave request.
- **Permissions:** `SELF_LEAVE` (All Employees)
- **Validation Rules:** `start_date` must be before `end_date`. `leave_type` must be an enum (sick, casual, annual).
- **Request Body:**
  ```json
  { "leave_type": "annual", "start_date": "2024-11-01", "end_date": "2024-11-05", "reason": "Vacation" }
  ```

### `PATCH /leaves/:id/status`
- **Description:** Manager approves or rejects a leave.
- **Permissions:** `APPROVE_LEAVES` (HR Manager, Project Manager)
- **Request Body:** `{ "status": "approved" | "rejected" }`

---

## 5. CRM Module (Leads)

### `GET /crm/leads`
- **Description:** Fetch sales pipeline.
- **Permissions:** `READ_LEADS` (Sales Manager, Employee)

### `POST /crm/leads`
- **Description:** Add a new prospect.
- **Permissions:** `CREATE_LEADS`
- **Validation Rules:** `company_name` and `email` required.
- **Request Body:**
  ```json
  { "company_name": "Acme Corp", "contact_name": "Jane", "email": "jane@acme.com", "estimated_value": 15000 }
  ```

### `PATCH /crm/leads/:id/stage`
- **Description:** Move a lead through the pipeline.
- **Permissions:** `UPDATE_LEADS`
- **Request Body:** `{ "status": "qualified" }`

---

## 6. Clients Module

### `POST /clients`
- **Description:** Convert a won lead into an active Client.
- **Permissions:** `CREATE_CLIENTS` (Sales Manager, Super Admin)
- **Validation Rules:** `company_name` and `primary_contact_email` required.
- **Request Body:** `{ "lead_id": "uuid", "company_name": "Acme Corp", "primary_contact_email": "jane@acme.com" }`

---

## 7. Projects Module

### `POST /projects`
- **Description:** Create a new project for a client.
- **Permissions:** `CREATE_PROJECTS` (Project Manager, Super Admin)
- **Validation Rules:** `client_id` must exist.
- **Request Body:**
  ```json
  { "client_id": "uuid", "name": "Website Redesign", "budget": 25000, "deadline": "2024-12-31" }
  ```

---

## 8. Tasks Module

### `POST /projects/:projectId/tasks`
- **Description:** Create a task within a project.
- **Permissions:** `CREATE_TASKS`
- **Validation Rules:** `title` required. `assignee_id` must be an active employee.
- **Request Body:** `{ "title": "Setup Database", "assignee_id": "uuid", "priority": "high" }`

### `PATCH /tasks/:taskId/status`
- **Description:** Update task status (Kanban board drag & drop).
- **Permissions:** `UPDATE_TASKS` (Assignee, Project Manager)
- **Request Body:** `{ "status": "in_progress" | "review" | "done" }`

---

## 9. Finance Module (Expenses)

### `POST /finance/expenses`
- **Description:** Submit a company expense.
- **Permissions:** `CREATE_EXPENSES`
- **Validation Rules:** `amount` > 0. `category` required.
- **Request Body:**
  ```json
  { "category": "Software", "amount": 120.50, "date": "2024-10-24", "description": "AWS Hosting" }
  ```

---

## 10. Invoices Module

### `POST /invoices`
- **Description:** Generate an invoice for a client.
- **Permissions:** `CREATE_INVOICES` (Finance Manager, Super Admin)
- **Validation Rules:** `client_id` required. Items array must not be empty.
- **Request Body:**
  ```json
  {
    "client_id": "uuid",
    "project_id": "uuid",
    "due_date": "2024-11-24",
    "items": [
      { "description": "Development Phase 1", "amount": 5000 }
    ]
  }
  ```
- **Response Structure:** `{ "id": "uuid", "invoice_number": "INV-2024-001", "total": 5000, "status": "draft" }`

### `POST /invoices/:id/send`
- **Description:** Emails the invoice to the client portal.
- **Permissions:** `SEND_INVOICES`

---

## 11. Payroll Module

### `POST /payroll/generate`
- **Description:** Generate salary slips for a specific month.
- **Permissions:** `RUN_PAYROLL` (HR Manager, Super Admin)
- **Validation Rules:** `month` and `year` required. Checks attendance and leave data automatically.
- **Request Body:** `{ "month": 10, "year": 2024 }`
- **Response Structure:** `{ "status": "success", "processed_employees": 42, "total_payout": 245000 }`

---

## 12. Marketing Module

### `POST /marketing/campaigns`
- **Description:** Log a new marketing campaign to track ROI against CRM Leads.
- **Permissions:** `CREATE_CAMPAIGNS` (Marketing Manager)
- **Validation Rules:** `budget` required. `platform` required.
- **Request Body:**
  ```json
  { "name": "Q4 LinkedIn Outreach", "platform": "LinkedIn", "budget": 5000, "start_date": "2024-10-01" }
  ```
