# Logical Components - Unit 5 (u5-admin-attendance)

## Backend Components

### AdminAttendanceModule (`backend/src/admin-attendance/`)

| Component                    | File                                    | Trách nhiệm                                                                     |
| ---------------------------- | --------------------------------------- | ------------------------------------------------------------------------------- |
| `AdminAttendanceController`  | `admin-attendance.controller.ts`        | Route handlers: `GET /admin/attendance`, `PATCH /admin/attendance/:sessionId`   |
| `AdminAttendanceService`     | `admin-attendance.service.ts`           | Business logic: list query, timestamp update, constraint validation, audit hook |
| `AdminGetAttendanceQueryDto` | `dto/admin-get-attendance-query.dto.ts` | Validate & transform query params (list endpoint)                               |
| `AdminUpdateAttendanceDto`   | `dto/admin-update-attendance.dto.ts`    | Validate & transform request body (update endpoint)                             |
| `AuditPort`                  | `ports/audit.port.ts`                   | Interface định nghĩa contract audit log                                         |
| `NullAuditAdapter`           | `adapters/null-audit.adapter.ts`        | No-op implementation của AuditPort                                              |

### Dependency Flow

```
AdminAttendanceController
  → AdminAttendanceService
      → PrismaService (read AttendanceSession, AttendanceRecord, User)
      → PrismaService (write AttendanceRecord.timestamp in transaction)
      → AuditPort (injected as NullAuditAdapter)
  → AccessTokenGuard (U1)
  → AdminGuard (U1)
```

## Frontend Components

### Service Layer (`frontend/src/services/`)

| Component                | File                         | Trách nhiệm                                            |
| ------------------------ | ---------------------------- | ------------------------------------------------------ |
| `adminAttendanceService` | `adminAttendance.service.ts` | `getList(params)`, `updateTimestamps(sessionId, body)` |

### Components (`frontend/src/components/admin-attendance/`)

| Component               | File                        | Trách nhiệm                               |
| ----------------------- | --------------------------- | ----------------------------------------- |
| `AdminAttendanceFilter` | `AdminAttendanceFilter.tsx` | Form filter: employee select + date range |
| `AdminAttendanceTable`  | `AdminAttendanceTable.tsx`  | Bảng danh sách + EmptyState               |
| `AdminAttendanceRow`    | `AdminAttendanceRow.tsx`    | 1 dòng trong bảng                         |
| `PhotoViewerModal`      | `PhotoViewerModal.tsx`      | Modal xem ảnh bằng chứng                  |
| `EditTimestampModal`    | `EditTimestampModal.tsx`    | Modal chỉnh sửa giờ                       |
| `PaginationControls`    | `PaginationControls.tsx`    | Điều khiển phân trang                     |

### Types (`frontend/src/types/`)

| Type                          | File                 | Mô tả                               |
| ----------------------------- | -------------------- | ----------------------------------- |
| `AdminAttendanceItem`         | `adminAttendance.ts` | DTO type cho 1 item trong danh sách |
| `AdminAttendanceListResponse` | `adminAttendance.ts` | DTO type cho response danh sách     |

### Pages (`frontend/src/app/(admin)/admin/attendance/`)

| Component             | File       | Trách nhiệm                      |
| --------------------- | ---------- | -------------------------------- |
| `AdminAttendancePage` | `page.tsx` | Trang quản lý chấm công hệ thống |
