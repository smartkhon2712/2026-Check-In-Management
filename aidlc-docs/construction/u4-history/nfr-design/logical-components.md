# Logical Components - Unit 4 (u4-history)

## 1. Sơ đồ Luồng Logic (Logical Flow)

```
[Client: Employee Browser]
        |
        | GET /attendance/history?startDate=&endDate=&page=&limit=
        v
[AttendanceController]
  - @UseGuards(AccessTokenGuard)    ← NFR: Authn/Authz
  - @Get('history')
  - Validate Query: GetHistoryQueryDto  ← NFR: Input Validation
  - Extract userId from req.authUser.userId  ← NFR: Data Scoping
        |
        v
[AttendanceService.getHistory(userId, startDate, endDate, page, limit)]
  - Build Prisma where conditions
  - Validate startDate <= endDate  ← NFR: Business Validation
  - Promise.all([findMany, count])  ← NFR: Offset Pagination
  - Map to AttendanceHistoryItemDto
        |
        v
[PrismaService]
  - attendanceSession.findMany(...)  ← index: userId + date
  - attendanceSession.count(...)
        |
        v
[Response: AttendanceHistoryResponseDto]
  { data[], total, page, limit, totalPages }
```

## 2. Các lớp tham gia (Participating Classes)

| Lớp                            | Trách nhiệm                                | File                                                       |
| ------------------------------ | ------------------------------------------ | ---------------------------------------------------------- |
| `AttendanceController`         | Route handling, guard, query extraction    | `backend/src/attendance/attendance.controller.ts`          |
| `AttendanceService`            | Business logic, query building, pagination | `backend/src/attendance/attendance.service.ts`             |
| `GetHistoryQueryDto`           | Input validation DTO                       | `backend/src/attendance/dto/get-history-query.dto.ts`      |
| `PrismaService`                | DB access                                  | `backend/src/prisma/prisma.service.ts`                     |
| `AttendanceHistoryPage`        | UI page                                    | `frontend/src/app/(dashboard)/attendance/history/page.tsx` |
| `attendanceService.getHistory` | Frontend API call                          | `frontend/src/services/attendance.service.ts`              |
