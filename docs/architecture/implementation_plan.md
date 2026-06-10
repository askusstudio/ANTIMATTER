# ANTIMATTER - Business Operating System Architecture & Plan

> [!NOTE]
> **ANTIMATTER** is a complete Business Operating System designed for agencies, service businesses, startups, and growing companies. It combines HRMS, CRM, Project Management, Finance, Invoicing, Payroll, Marketing Analytics, Client Portal, and Business Intelligence into a single premium platform.

## User Review Required

> [!IMPORTANT]
> Please review the proposed architecture, specifically the tech stack. The plan currently proposes **Next.js** for the frontend and a **PostgreSQL** relational database for robust data management. Let me know if you have other preferences (e.g., Firebase, Supabase, or specific UI component libraries).

## Open Questions

- **Database / Backend:** Do you prefer a custom Node.js/PostgreSQL backend, or a Backend-as-a-Service like Firebase or Supabase to accelerate development?
- **Mobile Application:** Do you want to build the mobile app simultaneously using React Native (Expo), or focus on a responsive Progressive Web App (PWA) first?
- **Styling:** The default approach uses modern Vanilla CSS. Would you prefer to use TailwindCSS for faster UI iteration, given the scale of the dashboard?
- **Branding:** Are there specific color palettes or typography choices you have in mind for the "ANTIMATTER" brand?

---

## 1. Product Architecture

To ensure a highly scalable, secure, and responsive platform, we will use a modern decoupled architecture.

### Frontend (Web)
- **Framework:** Next.js (React) for App Router, Server-Side Rendering (SSR), and SEO capabilities.
- **State Management:** Zustand or Redux Toolkit for complex global state (e.g., user sessions, current active modules).
- **Styling:** Vanilla CSS (CSS Modules) utilizing modern features (CSS Variables, Grid, Flexbox, custom scrollbars, backdrop-filters for glassmorphism).
- **Data Fetching:** React Query or SWR for caching and real-time synchronization.

### Frontend (Mobile - Future/Concurrent)
- **Framework:** React Native with Expo.
- **Shared Logic:** Extracting business logic and API calls into a shared monorepo package (e.g., Turborepo) to share code between Web and Mobile.

### Backend & API
- **API Layer:** RESTful APIs or GraphQL via Node.js (Express/NestJS) or Next.js API Routes.
- **Authentication:** JWT-based authentication with Role-Based Access Control (RBAC). OAuth integration for Google/Microsoft single sign-on.
- **Real-Time:** WebSockets (Socket.io) for real-time notifications, chat, and live dashboard updates.

### Database & Storage
- **Primary Database:** PostgreSQL (relational structure is best for interconnected ERP/CRM data).
- **Vector Database (AI-Ready):** pgvector (extension for PostgreSQL) or Pinecone to store text embeddings for semantic search, meeting summaries, and AI context retrieval.
- **Caching & Queues:** Redis for session management and background task queues (BullMQ) to handle long-running AI generation tasks (e.g., Proposal & Reporting generation).
- **File Storage:** AWS S3 or Google Cloud Storage for documents, invoices, and profile pictures.

### AI Integration Layer
To support future AI features (Proposals, Invoices, HR/Sales Assistants):
- **AI Orchestration:** Vercel AI SDK or LangChain.js to handle LLM streaming responses and tool calling directly within Next.js API Routes.
- **LLM Provider:** OpenAI API (GPT-4o) or Anthropic Claude for text generation, reasoning, and data analysis.
- **Async Job Processing:** Background workers for heavy AI tasks (e.g., Performance Analyzer compiling quarterly reports) to prevent API timeouts.
- **Real-time AI Chat:** WebSocket or Edge-streaming endpoints for the AI Sales and HR Assistants.

---

## 2. Module Structure

The platform is divided into core modules, dynamically loaded based on the user's role.

- **Core/Admin Module:** Settings, Role Management, Company Profile, Audit Logs.
- **HRMS & Payroll:** Employee directory, attendance, leave management, payroll processing, benefits.
- **CRM & Sales:** Lead pipelines, contact management, deal tracking, email integrations.
- **Project Management:** Kanban boards, task assignments, time tracking, Gantt charts.
- **Finance & Invoicing:** Estimates, invoice generation, expense tracking, payment gateway integrations (Stripe/PayPal).
- **Marketing Analytics:** Campaign tracking, lead sources, conversion rates.
- **Business Intelligence (BI):** Custom reporting, data visualization, cross-module insights.
- **Client Portal:** Restricted view for clients to see project progress, approve invoices, and communicate.

---

## 3. Database Structure (High-Level Entity Relationship)

A relational database (PostgreSQL) is ideal here.

### Core Entities
- **Users:** `id`, `name`, `email`, `password_hash`, `role_id`, `status`, `created_at`
- **Roles:** `id`, `name` (Super Admin, HR Manager, etc.), `permissions` (JSON/Array)
- **Companies/Tenants:** `id`, `name`, `subscription_plan`, `settings` (For multi-tenant SaaS architecture)

### HRMS Entities
- **Employees:** `id`, `user_id`, `department`, `designation`, `salary`, `joining_date`
- **Attendance:** `id`, `employee_id`, `date`, `check_in`, `check_out`, `status`
- **Leaves:** `id`, `employee_id`, `leave_type`, `start_date`, `end_date`, `status`

### CRM & Sales Entities
- **Leads:** `id`, `name`, `company`, `email`, `status` (New, Contacted, Qualified), `value`, `assigned_to`
- **Clients:** `id`, `user_id` (if they have portal access), `company_name`, `contact_details`

### Project Management Entities
- **Projects:** `id`, `client_id`, `name`, `status`, `budget`, `deadline`, `manager_id`
- **Tasks:** `id`, `project_id`, `title`, `description`, `assignee_id`, `status` (Todo, In Progress, Done), `due_date`

### Finance Entities
- **Invoices:** `id`, `client_id`, `project_id`, `amount`, `status` (Draft, Sent, Paid), `due_date`, `pdf_url`
- **Expenses:** `id`, `category`, `amount`, `date`, `approved_by`

---

## 4. Navigation System

The navigation will feature a collapsible sidebar for main modules and a top app bar for global actions.

### Sidebar (Contextual based on Role)
- **Dashboard** (Overview)
- **HR & Team** (Directory, Leaves, Payroll)
- **Sales & CRM** (Leads, Clients, Deals)
- **Projects** (Boards, Tasks, Time)
- **Finance** (Invoices, Expenses)
- **Reports & BI** (Analytics)
- **Settings** (Appears at the bottom)

### Top Navigation Bar
- **Global Search:** Command palette (Cmd+K) to search across all modules (users, tasks, invoices).
- **Quick Add (+):** Dropdown to quickly create a Task, Lead, or Invoice.
- **Notifications:** Bell icon with unread count and real-time dropdown.
- **Profile Menu:** User avatar, role badge, dark/light mode toggle, logout.

---

## 5. Dashboard Layout

The dashboard will be modular and customizable, utilizing a CSS Grid layout.

**Layout Structure:**
- **Header:** Welcome message, date, and high-level company health metric (e.g., "MRR is up 12%").
- **KPI Cards (Top Row):** 4-5 glassmorphism cards showing critical metrics based on role (e.g., Total Revenue, Active Projects, Pending Leaves, New Leads).
- **Main Content Area (Split Grid):**
    - **Left Column (Actionable):** "My Tasks Today", "Recent Activity/Feed", "Pending Approvals".
    - **Right Column (Visual):** Charts (Revenue trend line, Leads funnel chart).
- **Bottom Section:** Data tables for quick access (e.g., "Recent Invoices", "Overdue Tasks").

---

## 6. User Flow

### 1. Onboarding & Authentication
1. User visits `antimatter.com` -> Clicks "Login" or "Start Free Trial".
2. **Super Admin** registers the company -> Sets up Company Profile -> Invites Employees.
3. Users receive email invites -> Create password -> Login.

### 2. Daily Workflow (Example: Project Manager)
1. **Login:** Lands on personalized Dashboard. Sees 3 tasks due today and 1 new notification.
2. **Notification Click:** Clicks notification "Client commented on Project X". Routes to Project Module -> specific task.
3. **Action:** Replies to client, moves task from "In Progress" to "Review".
4. **Time Tracking:** Clicks "Start Timer" on the task.
5. **Cross-module interaction:** Once the project is marked "Done", the system prompts: "Generate Invoice for Project X?" -> Routes to Finance module.

### 3. Client Portal Flow
1. Client logs in with restricted credentials.
2. Lands on Client Dashboard: Sees active projects, pending invoices, and a messaging widget.
3. Views an invoice -> Clicks "Pay Now" -> Handled via Stripe integration -> System auto-updates invoice status to "Paid" and notifies Finance team.

---

## Verification Plan

### Development Phases
1. **Phase 1: Foundation.** Setup Next.js, database schema, authentication, and core UI shell (sidebar, topbar, theme switching).
2. **Phase 2: CRM & HR.** Build out Leads, Clients, and Employee directories.
3. **Phase 3: Projects & Finance.** Implement task boards, time tracking, and invoice generation.
4. **Phase 4: BI & Client Portal.** Build reporting dashboards and the restricted client view.

### Automated Tests
- Unit tests for utility functions and permissions logic.
- E2E tests (Playwright/Cypress) for critical paths: Login, Creating an Invoice, Moving a Task.

### Manual Verification
- Verify Role-Based Access Control: Log in as Employee and ensure Finance/Payroll tabs are completely inaccessible and API routes return 403.
- Verify UI responsiveness across Desktop, Tablet, and Mobile views.
- Test Dark/Light mode color contrast and glassmorphism effects.
