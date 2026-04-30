# Deployment Architecture - Unit 4 (u4-history)

## 1. Kiến trúc Triển khai (Deployment Architecture)

Không thay đổi so với U3. Tham khảo `aidlc-docs/construction/u3-attendance/infrastructure-design/deployment-architecture.md`.

```
[Employee Browser]
      |
      | HTTPS
      v
[AWS EC2 - Nginx Reverse Proxy]
      |                    |
      | /api/*             | /*
      v                    v
[NestJS :4000]      [Next.js :3000]
  GET /attendance/history
      |
      v
[AWS RDS PostgreSQL]
  attendance_sessions
  attendance_records
```

## 2. Luồng Request (Request Flow for GET /attendance/history)

1. Browser gửi `GET /api/attendance/history?...` với `Authorization: Bearer <token>` header.
2. Nginx forward đến NestJS port 4000.
3. `AccessTokenGuard` validate JWT → trích xuất `userId`.
4. `ValidationPipe` validate query params (DTO).
5. `AttendanceService.getHistory()` truy vấn RDS PostgreSQL.
6. Response JSON trả về Browser.

## 3. Ghi chú Triển khai (Deployment Notes)

- Không cần database migration mới (schema không thay đổi).
- Không cần build bước nào đặc biệt cho U4 ngoài `npm run build` thông thường.
- Endpoint mới sẽ được active ngay sau khi restart NestJS server.
