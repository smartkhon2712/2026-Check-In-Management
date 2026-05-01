# Deployment Architecture - Unit 5 (u5-admin-attendance)

## Kiến trúc Triển khai (Unchanged from U4)

```
[Admin Browser]
      |
      | HTTPS
      v
[Nginx / Reverse Proxy] ── EC2
      |
      +──── /admin/* ──────────> [NestJS Backend :4000]
      |                               |
      |                               +── AdminAttendanceModule (NEW in U5)
      |                               +── AttendanceModule (U3/U4)
      |                               +── UsersModule (U2)
      |                               +── AuthModule (U1)
      |                               |
      |                               +── [Prisma ORM]
      |                                         |
      |                                    [RDS PostgreSQL]
      |
      +──── /* ──────────────> [Next.js Frontend :3000]
                                    |
                                    +── /admin/attendance/* (NEW in U5)
                                    +── /admin/users/* (U2)
                                    +── /attendance/* (U3/U4)
                                    +── /login (U1)
```

## Luồng Dữ liệu U5 (Data Flow)

```
Admin Browser
  → GET /admin/attendance?employeeId=&startDate=&endDate=&page=
  → NestJS: AdminAttendanceController
  → AdminGuard (verify JWT + ADMIN role)
  → AdminAttendanceService.getList()
  → Prisma: SELECT sessions + records + users (JOIN, paginated)
  → RDS PostgreSQL
  → Response: AdminAttendanceListResponseDto

Admin Browser
  → PATCH /admin/attendance/:sessionId { checkinTime, checkoutTime }
  → NestJS: AdminAttendanceController
  → AdminGuard
  → AdminAttendanceService.updateTimestamps()
  → Prisma.$transaction([update checkInRecord, update checkOutRecord])
  → NullAuditAdapter.log() (no-op)
  → RDS PostgreSQL
  → Response: AdminAttendanceUpdateResponseDto
```

## Deployment Notes

- Module `admin-attendance` được đăng ký vào `AppModule` — deploy cùng server với các module khác.
- Không cần restart infrastructure, chỉ cần redeploy NestJS backend và Next.js frontend.
