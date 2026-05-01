# Code Generation Summary — u5-admin-attendance

## Unit Overview

**Unit**: U5 — Quản lý Chấm công Hệ thống (Admin Attendance Management)
**Status**: Complete

---

## Backend Files Created / Modified

| File                                                                 | Type     | Description                                                                    |
| -------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| `backend/src/admin-attendance/ports/audit.port.ts`                   | New      | `AuditPort` interface + `AUDIT_PORT` token (Port/Adapter pattern)              |
| `backend/src/admin-attendance/adapters/null-audit.adapter.ts`        | New      | No-op `NullAuditAdapter` (default, future-ready)                               |
| `backend/src/admin-attendance/dto/admin-get-attendance-query.dto.ts` | New      | Query params DTO for `GET /admin/attendance`                                   |
| `backend/src/admin-attendance/dto/admin-update-attendance.dto.ts`    | New      | Request body DTO for `PATCH /admin/attendance/:sessionId`                      |
| `backend/src/admin-attendance/admin-attendance.service.ts`           | New      | Business logic: `getList()` + `updateTimestamps()`                             |
| `backend/src/admin-attendance/admin-attendance.controller.ts`        | New      | Route handlers with `AccessTokenGuard`, `RolesGuard`, `@RequireRoles('admin')` |
| `backend/src/admin-attendance/admin-attendance.module.ts`            | New      | NestJS module registering service + audit adapter                              |
| `backend/src/app.module.ts`                                          | Modified | Added `AdminAttendanceModule` to root imports                                  |

## API Endpoints

| Method  | Path                           | Auth      | Description                            |
| ------- | ------------------------------ | --------- | -------------------------------------- |
| `GET`   | `/admin/attendance`            | Admin JWT | List sessions (paginated, filterable)  |
| `PATCH` | `/admin/attendance/:sessionId` | Admin JWT | Update check-in / check-out timestamps |

## Backend Tests

| File                                                              | Tests                                                                                                |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `backend/tests/admin-attendance/admin-attendance.service.test.ts` | 7 tests covering getList (empty + error cases) and updateTimestamps (all validation paths + success) |

---

## Frontend Files Created / Modified

| File                                                                 | Type     | Description                                                            |
| -------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------- |
| `frontend/src/types/adminAttendance.ts`                              | New      | TypeScript types for the feature                                       |
| `frontend/src/services/adminAttendance.service.ts`                   | New      | API service (`getList`, `updateTimestamps`)                            |
| `frontend/src/components/admin-attendance/AdminAttendanceFilter.tsx` | New      | Filter form (employee select + date range)                             |
| `frontend/src/components/admin-attendance/PhotoViewerModal.tsx`      | New      | Evidence photo viewer modal                                            |
| `frontend/src/components/admin-attendance/EditTimestampModal.tsx`    | New      | Timestamp edit modal with client-side validation                       |
| `frontend/src/components/admin-attendance/AdminAttendanceRow.tsx`    | New      | Single table row (employee, date, times, status badge, action buttons) |
| `frontend/src/components/admin-attendance/AdminAttendanceTable.tsx`  | New      | Table with header + rows, empty state, loading state                   |
| `frontend/src/components/admin-attendance/PaginationControls.tsx`    | New      | Prev/Next pagination with page counter                                 |
| `frontend/src/app/admin/attendance/page.tsx`                         | New      | Full orchestrating page (filter + table + modals)                      |
| `frontend/src/components/layout/SidebarLayout.tsx`                   | Modified | Added "Quản lý chấm công" nav item for admin role                      |

## Frontend Tests

| File                                                 | Tests                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `frontend/tests/attendance/admin-attendance.test.ts` | 5 tests covering getList (data shape, filter params, photoUrl), updateTimestamps (payload), error propagation |

---

## Key Design Decisions

- **No new DB migration**: U5 reads and updates existing `AttendanceSession` / `AttendanceRecord` tables only.
- **Audit Port/Adapter**: `AuditPort` interface with `NullAuditAdapter` (no-op) — future-ready for Epic 6 audit trail without breaking changes.
- **Admin scoping**: `getList` returns all employees' sessions (no `userId` filter), unlike U4 (employee history scoped to `req.authUser.userId`).
- **Transaction update**: `prisma.$transaction([updateCheckIn, updateCheckOut])` ensures atomicity when updating timestamps.
- **Business rule enforcement**: Validates SESSION_NOT_FOUND (404), SESSION_NOT_CLOSED (checkoutTime on OPEN session = 400), INVALID_RANGE (checkin ≥ checkout = 400), NO_CHANGE_PROVIDED (no fields = 400).
