# ANTIMATTER - Master Developer Handoff Document

> [!IMPORTANT]
> This is the master specification document for the engineering and design teams. It consolidates the vision, architecture, and phased roadmap for the ANTIMATTER platform.

---

## 1. Product Vision
**ANTIMATTER** is a unified, AI-driven Business Operating System built for agencies, service businesses, startups, and growing companies. The platform eliminates the need for multiple fragmented software subscriptions by combining HRMS, CRM, Project Management, Finance, and Business Intelligence into a single, cohesive, premium experience.

**Design Aesthetic:** Minimalist, high-density glassmorphism inspired by Notion, ClickUp, HubSpot, and Zoho One.

---

## 2. Technical Stack
- **Frontend Framework:** Next.js 14+ (App Router), React, TypeScript.
- **Styling:** Vanilla CSS (CSS Modules) utilizing HSL variables for native Light/Dark mode.
- **Backend Architecture:** Node.js, Express.js (Domain-Driven Design).
- **Database:** PostgreSQL (Relational, Multi-tenant) with `pgvector` for AI embeddings.
- **AI Orchestration:** Vercel AI SDK, OpenAI (GPT-4o).
- **Caching & Queues:** Redis & BullMQ (for heavy background tasks).

---

## 3. Core Features & Modules
1. **Founder Dashboard:** 360° view of financials, sales, and operations on a single screen.
2. **HRMS:** Employee directory, attendance tracking, and self-service leave management.
3. **CRM:** Visual Kanban pipelines for lead qualification and deal tracking.
4. **Projects & Tasks:** Drag-and-drop task management linked directly to clients and employees.
5. **Finance & Payroll:** Automated invoice generation, expense tracking, and monthly salary calculation.
6. **Client Portal:** Secure, external-facing portal for clients to view project progress and pay invoices via Stripe.
7. **AI Assistant:** Native orchestration to generate proposals, answer data queries, and draft invoices.

---

## 4. User Roles & Permissions
The system utilizes strict Role-Based Access Control (RBAC) tied to a `tenant_id`.
1. **Super Admin / Founder:** Unrestricted access to all data and settings.
2. **HR Manager:** Access to `employees`, `attendance`, `leaves`, and `payroll` modules.
3. **Sales Manager:** Access to `leads`, `clients`, and `marketing_campaigns`.
4. **Project Manager:** Access to `projects`, `tasks`, and the ability to log time.
5. **Employee:** Restricted to viewing their own tasks, logging their own time/attendance, and submitting personal leaves.
6. **Client (Portal User):** External access restricted entirely by their specific `client_id` foreign key.

---

## 5. Architecture Documentation Links

> [!TIP]
> The exact technical specifications have been separated into dedicated markdown artifacts for easier consumption by specialized teams.

### 🗄️ Database Architecture
A 20-module, enterprise-grade PostgreSQL schema ensuring strict multi-tenancy and audit compliance.
👉 **[View Full Database Schema](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/database_architecture.md)**

### 🌐 API & Backend Architecture
An N-Tier (Controller -> Service -> Repository) Node.js/Express framework utilizing stateless JWT authentication.
👉 **[View API Endpoint Specs](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/api_architecture.md)**
👉 **[View Backend DDD Structure](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/backend_architecture.md)**

### 🎨 UI/UX & Design System
The complete visual token system (HSL colors, Inter typography) and a granular screen inventory detailing every required field and button.
👉 **[View UI/UX Screen Inventory](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/ui_ux_inventory.md)**
👉 **[View Design System Rules](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/design_system.md)**

### 🚶 User Flows & Journeys
Step-by-step mapping of how different user personas interact with the platform throughout their workday.
👉 **[View User Journeys](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/user_journeys.md)**

---

## 6. Development Phases & Roadmap

We adhere to a **"Build Fast, Architect to Scale"** philosophy. The backend is designed for 20 modules, but the frontend delivery will be staggered.

- **Phase 1 (MVP - Weeks 1-4):** Focus purely on revenue-generating workflows. Deliver Authentication, Light CRM, Project Basics, and Invoicing.
- **Phase 2 (Version 1.0 - Weeks 5-10):** The complete OS. Introduce internal team management (HRMS, Payroll) and secure external collaboration (Client Portal with Stripe).
- **Phase 3 (Version 2.0 - Weeks 11-16):** The AI Enterprise. Deploy `pgvector`, the AI Proposal/Invoice Generators, and deep Business Intelligence reporting.

👉 **[View Full CTO Roadmap](file:///Users/kulbhushan/.gemini/antigravity-ide/brain/05cecb9a-87ac-437b-936c-15af249af4de/development_roadmap.md)**
