# ANTIMATTER - Complete Detailed Screen Inventory

> [!NOTE]
> This document catalogs every specific screen, modal, and drawer in the ANTIMATTER platform. It details exact fields, user actions, available buttons, and the RBAC permissions required to view or act on the screen.

---

## 1. Dashboard Module

### Screen: Founder Hero Dashboard
- **Purpose:** A single-screen 360° overview of business health without needing navigation.
- **Fields:** Revenue Today, Revenue Month, Profit Margin, Expenses, Outstanding Payments, New Leads, Closed Deals, Client Retention, Team Attendance Progress, Project Completion Progress, Upcoming Renewals List, Top Employees List, Top Clients Table.
- **Actions:** View real-time data, drill down by clicking KPI cards.
- **Buttons:** `Export PDF`, `Refresh Analytics`, `✨ Ask AI` (global).
- **Permissions:** `VIEW_FOUNDER_DASHBOARD` (Super Admin)

---

## 2. HRMS Module

### Screen: Employee Directory Page
- **Purpose:** Central list of all internal staff.
- **Fields:** Employee Avatar, First Name, Last Name, Department, Designation, Email, Current Status (Active/Leave).
- **Actions:** Search by name, filter by department, paginate list.
- **Buttons:** `+ Add Employee`, `Export CSV`, `View Profile`.
- **Permissions:** `READ_EMPLOYEES` (HR Manager, Super Admin)

### Modal: Add Employee
- **Purpose:** Onboarding form to invite a new staff member.
- **Fields:** First Name, Last Name, Email, Role Dropdown, Department, Designation, Base Salary, Joining Date.
- **Actions:** Input validation, automatic invite email dispatch.
- **Buttons:** `Cancel`, `Send Invite`.
- **Permissions:** `CREATE_EMPLOYEES`

### Screen: Attendance & Leave Dashboard
- **Purpose:** View team availability.
- **Fields:** Date Picker, List of Employees with Check-in/Check-out times, Pending Leave Requests List.
- **Actions:** View calendar.
- **Buttons:** `Approve Leave` (Inline), `Reject Leave` (Inline).
- **Permissions:** `READ_ATTENDANCE`, `APPROVE_LEAVES` (HR Manager, Project Manager)

---

## 3. CRM Module

### Screen: Leads Kanban Board
- **Purpose:** Visual pipeline for sales prospecting.
- **Fields:** Pipeline Stages (Columns: New, Contacted, Qualified, Negotiation, Closed). Lead Cards show: Company Name, Value, Priority Badge, Assignee Avatar.
- **Actions:** Drag and drop cards between stages, click card to open details.
- **Buttons:** `+ New Lead`, `Filter by Assignee`.
- **Permissions:** `READ_LEADS` (Sales Team)

### Drawer: Lead Details
- **Purpose:** Deep dive into a specific prospect's history.
- **Fields:** Company Info, Contact Name, Email, Phone, Expected Value, Probability (%), Activity Timeline, Notes.
- **Actions:** Log a call, add a note, change stage.
- **Buttons:** `Convert to Client`, `Save Note`, `Schedule Meeting`.
- **Permissions:** `UPDATE_LEADS`

### Screen: Client Directory
- **Purpose:** Manage active, paying customers.
- **Fields:** Client Name, Industry, LTV (Lifetime Value), Active Projects Count, Status.
- **Actions:** Search, sort by LTV.
- **Buttons:** `+ New Client`.
- **Permissions:** `READ_CLIENTS`

---

## 4. Projects Module

### Screen: Projects List Page
- **Purpose:** High-level view of all company deliverables.
- **Fields:** Project Name, Client Name, Health Status (On Track, At Risk), Budget Utilized (%), Deadline, Project Manager Avatar.
- **Actions:** Search, filter by Client/Status.
- **Buttons:** `+ Create Project`.
- **Permissions:** `READ_PROJECTS` (Project Managers, Super Admin)

### Screen: Project Workspace (Tasks Kanban)
- **Purpose:** The active workspace for a specific project.
- **Fields:** Task Title, Assignee, Due Date, Priority (Low, Med, High), Tags.
- **Actions:** Drag tasks across columns (Todo, In Progress, Review, Done).
- **Buttons:** `+ Add Task`, `Log Time` (Global Topbar Timer).
- **Permissions:** `READ_TASKS`, `UPDATE_TASKS` (Project Members)

### Modal: Create Task
- **Purpose:** Assign work to an employee.
- **Fields:** Title, Description (Rich Text), Assignee Dropdown, Due Date, Priority, Attachments.
- **Actions:** Upload files.
- **Buttons:** `Cancel`, `Create Task`.
- **Permissions:** `CREATE_TASKS`

---

## 5. Finance Module

### Screen: Invoices List
- **Purpose:** Track money owed and collected.
- **Fields:** Invoice Number, Client, Project, Issue Date, Due Date, Total Amount, Status Badge (Draft, Sent, Paid, Overdue).
- **Actions:** Filter by status.
- **Buttons:** `+ Generate Invoice`, `Send Reminder` (on Overdue items).
- **Permissions:** `READ_INVOICES` (Finance Manager, Super Admin)

### Screen: Invoice Builder Form
- **Purpose:** Create a customized bill.
- **Fields:** Client Select, Project Select, Due Date, Line Items (Description, Qty, Rate, Amount), Tax Rate, Discount, Notes.
- **Actions:** Auto-calculate totals, dynamically add/remove line items.
- **Buttons:** `Save Draft`, `Preview PDF`, `Send to Client`.
- **Permissions:** `CREATE_INVOICES`

### Screen: Expenses Dashboard
- **Purpose:** Track company spending.
- **Fields:** Category breakdown chart, recent expenses list (Date, Category, Amount, Reported By, Receipt Link).
- **Actions:** View receipts.
- **Buttons:** `+ Log Expense`.
- **Permissions:** `READ_EXPENSES`

---

## 6. Marketing Module

### Screen: Campaigns Overview
- **Purpose:** Track ROI of lead generation efforts.
- **Fields:** Campaign Name, Platform (LinkedIn, Google), Budget, Amount Spent, Leads Generated, Deals Won, ROI (%).
- **Actions:** Sort by ROI.
- **Buttons:** `+ New Campaign`.
- **Permissions:** `READ_CAMPAIGNS` (Marketing Manager)

---

## 7. Client Portal (External)

### Screen: Portal Login
- **Purpose:** Secure entry for external clients.
- **Fields:** Email, Password.
- **Actions:** Authenticate.
- **Buttons:** `Login`, `Forgot Password`.
- **Permissions:** Public / `PORTAL_USER`

### Screen: Client Overview Dashboard
- **Purpose:** Transparent view of their engagement with the agency.
- **Fields:** Active Projects List (with progress bars), Pending Invoices List, Recent Updates.
- **Actions:** Click invoice to view.
- **Buttons:** `Message Agency`.
- **Permissions:** `PORTAL_USER` (Data restricted via `client_id` foreign key)

### Screen: Secure Invoice View
- **Purpose:** Facilitate immediate payment.
- **Fields:** Full PDF-style invoice view, Agency Bank Details.
- **Actions:** Review line items.
- **Buttons:** `Download PDF`, `Pay via Stripe`.
- **Permissions:** `PORTAL_USER`
