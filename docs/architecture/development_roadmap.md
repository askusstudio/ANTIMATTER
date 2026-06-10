# ANTIMATTER - CTO Development Roadmap

> [!TIP]
> **CTO Philosophy:** Build Fast, Architect to Scale.
> 
> To launch an MVP quickly, we must aggressively cut scope to focus on the absolute core "money-making" workflow of a service business: **Lead -> Project -> Invoice**. 
> 
> While the features in the MVP will be minimal, the underlying architecture (Next.js App Router, PostgreSQL, Multi-tenancy, and AI orchestration) is already established. This ensures that when we scale to V1.0 and V2.0, we are building on a rock-solid foundation, not throwing away code.

---

## 1. Phase 1: MVP (Minimum Viable Product)
**Goal:** Prove the platform's value by delivering the core workflow that gets a business paid. 
**Estimated Timeline:** Weeks 1 - 4

### Strategy & Priorities
We will ignore complex HR systems and AI features for now. The focus is purely on managing a client lifecycle. 
- **Priority 1:** Security & Multi-tenancy.
- **Priority 2:** Seamless UI/UX for the Founder.

### Development Modules
- **Core System (Week 1):** Authentication (JWT), basic RBAC (Super Admin vs Employee), and the Founder Dashboard UI.
- **Light CRM (Week 2):** Simple list views for adding Leads and converting them into Clients.
- **Projects & Tasks (Week 3):** Basic Project creation and simple "To-Do / Done" task assignments.
- **Invoicing Basics (Week 4):** Generate an Invoice from a Project, save as PDF, and mark as Paid/Unpaid manually.

### Dependencies
- Next.js scaffolding (Completed).
- PostgreSQL database schema deployment (Completed).

---

## 2. Phase 2: Version 1.0 (The Complete OS)
**Goal:** Fulfill the promise of a unified "Business Operating System" by adding internal operations (HR) and external collaboration (Client Portal).
**Estimated Timeline:** Weeks 5 - 10

### Strategy & Priorities
With revenue tracking working, we shift to managing the team and improving client trust.
- **Priority 1:** HR & Payroll logic.
- **Priority 2:** Secure external access (Client Portal).

### Development Modules
- **HRMS & Attendance (Weeks 5-6):** Employee directory, self-service leave requests, and daily check-ins.
- **Payroll (Week 7):** Basic calculation engine that cross-references fixed salaries against approved leave data.
- **Advanced Projects (Week 8):** Time-tracking linked to tasks, and Kanban board drag-and-drop UI.
- **Client Portal (Weeks 9-10):** Secure login for external clients to view project progress and pay invoices via Stripe integration.

### Dependencies
- MVP modules must be highly stable and bug-free.
- Stripe API integration for the Client Portal.

---

## 3. Phase 3: Version 2.0 (The AI-Driven Enterprise)
**Goal:** Supercharge productivity. Move from a system that *stores* data to a system that *works* for the user.
**Estimated Timeline:** Weeks 11 - 16

### Strategy & Priorities
Leverage the data accumulated in V1.0 to train and provide context to the AI agents.
- **Priority 1:** AI Orchestration & RAG (Retrieval-Augmented Generation).
- **Priority 2:** Business Intelligence & Marketing Analytics.

### Development Modules
- **AI Infrastructure (Week 11):** Deploy `pgvector` for embedding storage, connect OpenAI via Vercel AI SDK.
- **AI Generators (Weeks 12-13):** AI Proposal Generator (turning CRM notes into PDFs) and AI Invoice Generator.
- **AI Assistants (Week 14):** Deploy the `✨ Ask AI` conversational assistant for Founders to query their own database ("How much did we make last month?").
- **Marketing & BI (Week 15):** Campaign tracking, ROI analysis, and dynamic cross-module reporting.
- **Real-Time Engine (Week 16):** Upgrade notifications from polling to WebSockets for instant team collaboration.

### Dependencies
- Significant amount of client and project data populated in V1.0 to make AI context useful.
- Background worker queues (Redis/BullMQ) to handle heavy AI generation tasks without timing out API routes.
