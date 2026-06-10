# ANTIMATTER - Complete User Journeys

> [!NOTE]
> This document maps the step-by-step workflows and screen transitions for the primary personas using the ANTIMATTER platform. It illustrates how different modules interconnect to create a seamless Business Operating System.

---

## 1. Founder Journey (Super Admin)

**Objective:** Daily business health check, high-level approvals, and strategic AI interaction.

1. **Authentication**
   - *Screen:* Login Page
   - *Action:* Logs in via Google SSO.
   - *Transition:* Routes directly to the **Founder Hero Dashboard**.
2. **Morning Health Check**
   - *Screen:* Founder Dashboard
   - *Action:* Reviews the 13 critical metrics. Sees a spike in the "Outstanding Payments" KPI card.
3. **Investigating Financials**
   - *Action:* Clicks the "Outstanding Payments" card.
   - *Transition:* Routes to `Finance > Invoices List Page` with a pre-applied filter `?status=overdue`.
4. **Actioning Overdue Payments**
   - *Screen:* Invoices List Page
   - *Action:* Clicks the "Send Reminder" button on the highest-value overdue invoice.
   - *Workflow:* System sends an automated email to the client -> A success toast notification appears in the bottom right.
5. **Strategic AI Assistance**
   - *Action:* Clicks the `✨ Ask AI` button in the Topbar.
   - *Screen:* **AI Assistant Drawer** slides out from the right.
   - *Workflow:* Types "Generate a Q3 cash flow summary." The AI orchestrator fetches data, streams the response, and provides a downloadable PDF link.

---

## 2. Sales Journey (Sales Manager)

**Objective:** Manage pipeline, qualify leads, and close deals.

1. **Starting the Day**
   - *Screen:* Login Page -> Routes to **CRM Dashboard**.
2. **Reviewing the Pipeline**
   - *Screen:* Leads Kanban Board
   - *Action:* Sees a new lead card in the "New Leads" column from a recent marketing campaign.
3. **Qualifying a Lead**
   - *Action:* Clicks on the lead card.
   - *Screen:* **Lead Details Drawer** slides out.
   - *Action:* Reviews contact details, leaves a note ("Called prospect, highly interested"), and closes the drawer.
   - *Workflow:* Drags the lead card from "New Leads" to "Negotiation".
4. **Closing the Deal & Client Conversion**
   - *Action:* Drags the card to the "Closed Won" column.
   - *Workflow:* A modal pops up: "Convert to Client?". User clicks "Yes".
   - *Transition:* System auto-creates a Client profile and routes the user to the **Client Profile Page**.
5. **Project Handoff**
   - *Screen:* Client Profile Page
   - *Action:* Clicks "Create Project" from the client view.
   - *Screen:* **New Project Modal** opens. Fills in project details and assigns a Project Manager.

---

## 3. Employee Journey (Project Member)

**Objective:** Track daily tasks, log time, and manage attendance.

1. **Clocking In**
   - *Screen:* Employee Dashboard
   - *Action:* Clicks the prominent "Check In" button at the top of the screen.
   - *Workflow:* System logs the timestamp in the Attendance module.
2. **Reviewing Daily Tasks**
   - *Action:* Navigates to the **Projects > My Tasks** tab.
   - *Screen:* Task Kanban Board (filtered by assignee: self).
3. **Executing Work**
   - *Action:* Clicks a task card "Design Homepage Wireframes".
   - *Screen:* **Task Details Drawer**.
   - *Action:* Clicks the "Start Timer" button inside the drawer.
   - *Workflow:* A persistent mini-timer appears in the Topbar. The user works on the design in their external tools.
4. **Completing the Task**
   - *Action:* Clicks "Stop Timer" in the Topbar. 
   - *Workflow:* System logs the time entry against the project.
   - *Action:* Changes task status dropdown from "In Progress" to "Review".
   - *Workflow:* System automatically sends a notification to the Project Manager.

---

## 4. HR Journey (HR Manager)

**Objective:** Onboard new hires, manage leaves, and process payroll.

1. **Handling Leave Requests**
   - *Screen:* HR Dashboard
   - *Action:* Notices a red badge on the "Leave Requests" widget.
   - *Transition:* Clicks widget -> Routes to **Leave Approval Dashboard**.
2. **Approving Leave**
   - *Screen:* Leave Approval Dashboard
   - *Action:* Reviews an annual leave request for John Smith. Clicks "Approve".
   - *Workflow:* Database updates, and a push notification is sent to John Smith.
3. **Monthly Payroll Generation**
   - *Action:* Navigates to **HR > Payroll Overview Dashboard**.
   - *Action:* Clicks "Generate Payroll".
   - *Screen:* **Generate Payroll Modal**.
   - *Workflow:* Selects "October 2024". The system cross-references the Attendance and Leaves modules to calculate precise deductions.
4. **Finalizing Payroll**
   - *Action:* Reviews the calculated summary list. Clicks "Confirm & Distribute Payslips".
   - *Workflow:* Emails containing PDF payslips are dispatched to all active employees.

---

## 5. Client Journey (External Portal)

**Objective:** Monitor project progress and pay invoices securely.

1. **Portal Access**
   - *Workflow:* Client receives an email "New Invoice from ANTIMATTER". Clicks the secure link.
   - *Screen:* **Client Login Page** (Branded for the Agency).
   - *Action:* Authenticates using their portal credentials.
2. **Reviewing the Dashboard**
   - *Screen:* **Client Dashboard**
   - *Action:* Sees a summary of Active Projects and an alert box for "1 Pending Invoice".
3. **Paying the Invoice**
   - *Action:* Clicks the "Pending Invoice" alert.
   - *Transition:* Routes to the **Invoice View Page**.
   - *Screen:* Displays the itemized invoice with a prominent "Pay with Stripe" button.
   - *Action:* Clicks Pay, completes the Stripe checkout overlay.
   - *Workflow:* System automatically marks the invoice as "Paid" in the Finance module and notifies the Founder/Finance Manager.
4. **Communicating with the Team**
   - *Action:* Clicks the "Message" icon in the bottom right.
   - *Screen:* **Support / Messages Drawer** opens.
   - *Workflow:* Types "Payment completed. Looking forward to Phase 2!" -> Message appears instantly on the Agency's internal project board.
