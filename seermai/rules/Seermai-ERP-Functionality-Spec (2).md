# Seermai ERP — Functionality Spec (V1, Locked)

> Frontend-only Angular app (Zoho-style HRMS). No backend — fake services + LocalStorage.
> This is the source of truth. If a feature isn't in this file, it's not in V1.

**Roles:** Supervisor (Admin-level) → Manager → Employee

---

## 1. Auth

| Role | Can do |
|---|---|
| All | Login, Logout |
| All | Session persists across refresh (LocalStorage) |

**Status:** Login ✅ done. AuthGuard ✅ done. RoleGuard — pending, build once role-specific routes exist. Logout button — pending wiring.

**Data link:** `User` (login only: username, password, role, `employeeId`) is separate from `Employee` (HR data). Linked via `employeeId`.

---

## 2. Employee

| Role | Can do |
|---|---|
| Supervisor | Create Employee, Create Manager, Edit/Remove Manager, Change a user's role, Assign Employee → Manager, Transfer Employee between Managers, Deactivate Employee |
| Manager | View employees under them only |
| Employee | No module |

**Rules:**
- Deactivate = set `status: 'inactive'`, never hard-delete (preserves history for Payroll/Attendance/Leave).
- One form for both "Add Employee" and "Add Manager" — creates both an `Employee` record and a linked `User` (login) record in one submit. Role is a dropdown field on the same form (Employee/Manager), since `Employee` model itself has no role field — role lives on `User` only. No separate form needed.
- If Role = Manager is selected, the "Assign to Manager" field doesn't apply (Managers don't report to another Manager in this hierarchy) — conditionally hide/disable it in the form.

---

## 3. Department

| Role | Can do |
|---|---|
| Supervisor | Add Department, Edit Department |
| Manager | View all departments, see which one they belong to |
| Employee | No module |

---

## 4. Payroll

Salary is sensitive — visibility is role-gated, not just "who can edit."

| Role | Can do |
|---|---|
| Employee | View own payslip only — salary, deductions, net pay |
| Manager | No salary figures. Sees team-level, non-monetary status only (e.g. "payroll processed" flag per employee, or attendance-driven deduction summary without ₹ amounts) |
| Supervisor | Full access — view/edit all salaries, set salary brackets, see company-wide payroll totals |

**Deduction logic (V1, locked):** Supervisor sets a global **"% deducted per unpaid leave day"** in Settings (percentage-based, not flat rupees — scales fairly across salary bands). Net pay = base salary − (unpaid leave days × (salary × deduction%)). Paid leave doesn't deduct. Payroll calculation reads this rate from Settings at calculation time.

---

## 5. Leave

| Role | Can do |
|---|---|
| Employee | Apply for leave, view own leave history/balance/status |
| Manager | Approve/Reject leave requests for their team; must provide a message on Reject |
| Supervisor | No approval role. Read-only **Leave Analytics** — company-wide absenteeism summary (e.g. % on leave this month). Optional, not core. |

**Status lifecycle:** `pending → approved` / `pending → rejected` (rejection requires a reason string).

---

## 6. Attendance

| Role | Can do |
|---|---|
| Employee | Punch In / Punch Out (single button, tied to `currentUser`, timestamp via `new Date()`), view own attendance log |
| Manager | Same punch in/out for themselves + view present/absent status of their team |
| Supervisor | View attendance across their one department — present/absent breakdown, not individual punch-by-punch detail |

**No ID entry / re-authentication for punching** — user is already logged in, that's redundant.

---

## 7. Settings

| Role | Can do |
|---|---|
| Employee | Change password, basic profile prefs (e.g. theme light/dark) |
| Manager | Same as Employee (no extra Settings scope) |
| Supervisor | System configuration — company name, standard working hours/day, default leave days allotted per year, **% deducted per unpaid leave day** (feeds Payroll calculation) |

Note: Supervisor's "default leave days" setting should feed into Leave module's starting balance for new employees — not just a static form with no effect.

---

## 8. Dashboard

| Role | Shows |
|---|---|
| Manager | Total work hours (team), active/inactive employee count, pie chart breakdown |
| Employee | Own attendance status, own leave status/balance |
| Supervisor | Company-wide snapshot — total employees, pending leave/assignment actions, attendance % today |

**Architecture (already decided):** shell component (`dashboard.ts`) reads `currentUser().role` and renders one of three role-specific child components. Built this way to keep each role's UI isolated instead of one template full of `@if` blocks.

**Status:** Shell scaffolded. Child components empty — intentionally deferred until Employee/Attendance/Leave modules exist with real data to show. Build last, not first.

---

## Data Architecture Notes

- **`mock-data.ts`** — one central file holding all hardcoded seed arrays (users, employees, departments, attendance, leave). Services import from here instead of each service hardcoding its own array. Makes resetting/reseeding fake data a one-file edit.
- **Models stay in `core/services/`**, one `.serviceModel.ts` + one `.services.ts` per domain (matches existing `auth.*` pattern).
- **Signals** for all in-memory state (`signal<T[]>`), updated via `.update()`, never mutated directly.
- **LocalStorage persistence pattern** (same for every service): on any array change → save whole array to LocalStorage. On service construction → read LocalStorage first, fall back to `mock-data.ts` seed if empty.
- **Cross-service calls are fine** (e.g. `EmployeeServices` calling `AuthServices.createUser()`), but data models stay separate — no service's model should hold another domain's fields (e.g. `User` never holds salary).

---

## Build Order (recommended)

1. ~~Auth (login, guard, persistence)~~ — mostly done
2. Employee (model, service, CRUD, Add Employee/Manager form) — in progress
3. Department
4. Attendance
5. Leave
6. Payroll — **needs a default "% deducted per unpaid leave day" seeded in `mock-data.ts`**, since Settings (where Supervisor configures this) is built later. Payroll reads from Settings once it exists.
7. Dashboard (all three role views, wired to real data from above)
8. Settings
9. RoleGuard (once role-specific routes actually exist to protect)

---

## Still Open / Needs a Decision Before Building

None — all open questions resolved. Spec is fully locked for V1.
