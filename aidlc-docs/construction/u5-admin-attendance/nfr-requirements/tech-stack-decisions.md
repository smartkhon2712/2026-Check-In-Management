# Quyết định Tech Stack - Unit 5 (u5-admin-attendance)

## Tóm tắt

Unit 5 **tái sử dụng toàn bộ tech stack** từ U1-U4. Không có thay đổi hay bổ sung công nghệ mới.

## Backend

| Công nghệ         | Phiên bản | Lý do                                              |
| ----------------- | --------- | -------------------------------------------------- |
| NestJS            | ~10.x     | Framework chính — đã thiết lập từ U1               |
| Prisma ORM        | ~5.x      | DB access layer — đã có schema và migrations từ U3 |
| class-validator   | ~0.14.x   | DTO validation — đã có từ U1                       |
| class-transformer | ~0.5.x    | DTO transformation — đã có từ U1                   |
| @nestjs/jwt       | ~10.x     | JWT verification trong AdminGuard — đã có từ U1    |

**Không cần thêm package backend nào mới.**

## Frontend

| Công nghệ     | Phiên bản | Lý do                                      |
| ------------- | --------- | ------------------------------------------ |
| Next.js       | ~14.x     | Framework chính — đã thiết lập từ U1       |
| React         | ~18.x     | UI framework — đã có                       |
| shadcn/ui     | Latest    | Component library — đã có từ U2            |
| Zustand       | ~4.x      | State management — đã có                   |
| Axios / Fetch | —         | HTTP client — đã có service layer từ U2/U3 |

**Không cần thêm package frontend nào mới.**

## Cơ sở dữ liệu

- PostgreSQL (qua Prisma) — **không cần migration mới** cho U5 (chỉ read + update timestamp của bảng hiện có).

## Quyết định về Audit Port

- `AuditPort` là TypeScript interface thuần túy — không cần package external.
- `NullAuditAdapter` là class no-op implement interface đó.
- Được inject vào `AdminAttendanceModule` qua NestJS DI với token `AUDIT_PORT`.
