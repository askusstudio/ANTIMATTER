# ANTIMATTER - Enterprise PostgreSQL Architecture

> [!NOTE]
> This is the complete, scalable PostgreSQL schema for ANTIMATTER, spanning 20 core modules. It utilizes `UUID` primary keys, strict foreign key constraints, `tenant_id` for multi-tenancy, and performance-optimized indexes.

---

## 1. Authentication & Multi-Tenancy

### Table: `tenants`
- **Fields:** `id` (UUID), `name` (VARCHAR), `domain` (VARCHAR), `created_at` (TIMESTAMP)
- **Primary Key:** `id`
- **Indexes:** `idx_tenants_domain`

### Table: `users`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `email` (VARCHAR), `password_hash` (VARCHAR), `is_active` (BOOLEAN), `last_login` (TIMESTAMP)
- **Primary Key:** `id`
- **Foreign Keys:** `tenant_id -> tenants(id)`
- **Relationships:** One-to-Many from `tenants`.
- **Indexes:** `idx_users_tenant_email` (tenant_id, email)

## 2. Roles & Permissions

### Table: `roles`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `name` (VARCHAR), `description` (TEXT)
- **PK:** `id` | **FK:** `tenant_id -> tenants(id)`

### Table: `permissions`
- **Fields:** `id` (UUID), `action` (VARCHAR), `resource` (VARCHAR)
- **PK:** `id`

### Table: `role_permissions`
- **Fields:** `role_id` (UUID), `permission_id` (UUID)
- **PK:** `(role_id, permission_id)` | **FK:** `role_id -> roles(id)`, `permission_id -> permissions(id)`

### Table: `user_roles`
- **Fields:** `user_id` (UUID), `role_id` (UUID)
- **PK:** `(user_id, role_id)` | **FK:** `user_id -> users(id)`, `role_id -> roles(id)`

## 3. Employee Management

### Table: `employees`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `user_id` (UUID), `first_name` (VARCHAR), `last_name` (VARCHAR), `department` (VARCHAR), `salary` (NUMERIC 12,2), `manager_id` (UUID)
- **PK:** `id`
- **FK:** `tenant_id -> tenants`, `user_id -> users(id)`, `manager_id -> employees(id)`
- **Relationships:** One-to-One with `users`. Self-referencing to `employees` for hierarchy.
- **Indexes:** `idx_emp_tenant`

## 4. Attendance

### Table: `attendance`
- **Fields:** `id` (UUID), `employee_id` (UUID), `date` (DATE), `check_in` (TIMESTAMP), `check_out` (TIMESTAMP), `status` (VARCHAR)
- **PK:** `id` | **FK:** `employee_id -> employees(id)`
- **Indexes:** `idx_attendance_emp_date` (employee_id, date)

## 5. Leave Management

### Table: `leaves`
- **Fields:** `id` (UUID), `employee_id` (UUID), `leave_type` (VARCHAR), `start_date` (DATE), `end_date` (DATE), `status` (VARCHAR - pending/approved/rejected), `approved_by` (UUID)
- **PK:** `id` | **FK:** `employee_id -> employees`, `approved_by -> employees`
- **Indexes:** `idx_leaves_emp`

## 6. Payroll

### Table: `payslips`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `employee_id` (UUID), `month` (INTEGER), `year` (INTEGER), `basic_salary` (NUMERIC), `deductions` (NUMERIC), `net_pay` (NUMERIC), `status` (VARCHAR)
- **PK:** `id` | **FK:** `employee_id -> employees`
- **Indexes:** `idx_payslips_emp_period` (employee_id, month, year)

## 7. CRM

### Table: `crm_pipelines`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `name` (VARCHAR)
- **PK:** `id` | **FK:** `tenant_id -> tenants`

### Table: `crm_stages`
- **Fields:** `id` (UUID), `pipeline_id` (UUID), `name` (VARCHAR), `order_index` (INTEGER)
- **PK:** `id` | **FK:** `pipeline_id -> crm_pipelines`

## 8. Leads

### Table: `leads`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `stage_id` (UUID), `company_name` (VARCHAR), `contact_email` (VARCHAR), `value` (NUMERIC), `assigned_to` (UUID)
- **PK:** `id` | **FK:** `stage_id -> crm_stages`, `assigned_to -> employees`
- **Indexes:** `idx_leads_tenant_stage`

## 9. Meetings

### Table: `meetings`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `title` (VARCHAR), `start_time` (TIMESTAMP), `end_time` (TIMESTAMP), `meeting_url` (VARCHAR), `lead_id` (UUID), `client_id` (UUID)
- **PK:** `id` | **FK:** `lead_id -> leads`, `client_id -> clients`

## 10. Proposals

### Table: `proposals`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `lead_id` (UUID), `title` (VARCHAR), `content` (TEXT), `value` (NUMERIC), `status` (VARCHAR - draft/sent/accepted)
- **PK:** `id` | **FK:** `lead_id -> leads`
- **Indexes:** `idx_proposals_lead`

## 11. Clients

### Table: `clients`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `company_name` (VARCHAR), `industry` (VARCHAR), `status` (VARCHAR)
- **PK:** `id` | **FK:** `tenant_id -> tenants`
- **Indexes:** `idx_clients_tenant`

### Table: `client_contacts`
- **Fields:** `id` (UUID), `client_id` (UUID), `name` (VARCHAR), `email` (VARCHAR), `is_primary` (BOOLEAN)
- **PK:** `id` | **FK:** `client_id -> clients`

## 12. Projects

### Table: `projects`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `client_id` (UUID), `name` (VARCHAR), `status` (VARCHAR), `budget` (NUMERIC), `manager_id` (UUID)
- **PK:** `id` | **FK:** `client_id -> clients`, `manager_id -> employees`
- **Indexes:** `idx_projects_client`

## 13. Tasks

### Table: `tasks`
- **Fields:** `id` (UUID), `project_id` (UUID), `title` (VARCHAR), `description` (TEXT), `status` (VARCHAR), `due_date` (DATE), `assignee_id` (UUID)
- **PK:** `id` | **FK:** `project_id -> projects`, `assignee_id -> employees`
- **Indexes:** `idx_tasks_project`, `idx_tasks_assignee`

## 14. Finance (Ledger)

### Table: `transactions`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `type` (VARCHAR - income/expense), `amount` (NUMERIC), `date` (DATE), `reference_id` (UUID) -- polymorphic linking to invoice/expense
- **PK:** `id` | **FK:** `tenant_id -> tenants`
- **Indexes:** `idx_trans_tenant_date`

## 15. Invoices

### Table: `invoices`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `client_id` (UUID), `project_id` (UUID), `total` (NUMERIC), `status` (VARCHAR - sent/paid/overdue), `due_date` (DATE)
- **PK:** `id` | **FK:** `client_id -> clients`, `project_id -> projects`
- **Indexes:** `idx_invoices_client`

### Table: `invoice_items`
- **Fields:** `id` (UUID), `invoice_id` (UUID), `description` (VARCHAR), `quantity` (NUMERIC), `rate` (NUMERIC), `amount` (NUMERIC)
- **PK:** `id` | **FK:** `invoice_id -> invoices`

## 16. Expenses

### Table: `expenses`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `reported_by` (UUID), `category` (VARCHAR), `amount` (NUMERIC), `date` (DATE), `status` (VARCHAR - pending/approved)
- **PK:** `id` | **FK:** `reported_by -> employees`

## 17. Marketing

### Table: `campaigns`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `name` (VARCHAR), `platform` (VARCHAR), `budget` (NUMERIC), `spent` (NUMERIC)
- **PK:** `id` | **FK:** `tenant_id -> tenants`

## 18. Notifications

### Table: `notifications`
- **Fields:** `id` (UUID), `user_id` (UUID), `title` (VARCHAR), `message` (TEXT), `is_read` (BOOLEAN), `created_at` (TIMESTAMP)
- **PK:** `id` | **FK:** `user_id -> users`
- **Indexes:** `idx_notif_user_unread` (user_id, is_read)

## 19. Audit Logs

### Table: `audit_logs`
- **Fields:** `id` (UUID), `tenant_id` (UUID), `user_id` (UUID), `action` (VARCHAR), `table_name` (VARCHAR), `record_id` (UUID), `old_data` (JSONB), `new_data` (JSONB), `created_at` (TIMESTAMP)
- **PK:** `id`
- **Indexes:** `idx_audit_tenant_table` (tenant_id, table_name)
- **Note:** Essential for enterprise compliance (SOC2/HIPAA).

## 20. Client Portal

### Table: `portal_users`
- **Fields:** `id` (UUID), `client_id` (UUID), `user_id` (UUID) -- Links to global users table for auth
- **PK:** `id` | **FK:** `client_id -> clients`, `user_id -> users`
- **Relationships:** Allows external clients to securely log in and only access resources tied to their `client_id`.
