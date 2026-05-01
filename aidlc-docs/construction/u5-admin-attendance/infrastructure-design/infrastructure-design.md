# Infrastructure Design - Unit 5 (u5-admin-attendance)

## 1. Tổng quan (Overview)

Unit 5 là module đọc-ghi trên dữ liệu chấm công đã tồn tại, **không yêu cầu thêm tài nguyên hạ tầng nào** so với U1-U4. Toàn bộ infrastructure đã được định nghĩa và triển khai từ các unit trước.

## 2. Tái sử dụng Hạ tầng Hiện có (Reused Infrastructure)

| Dịch vụ               | Mục đích trong U5                                                                     | Trạng thái  |
| --------------------- | ------------------------------------------------------------------------------------- | ----------- |
| AWS EC2 (1 instance)  | Chạy NestJS backend (thêm `admin-attendance` module) và Next.js frontend              | Đã có từ U1 |
| AWS RDS PostgreSQL    | Đọc `AttendanceSession`, `AttendanceRecord`, `User`; Ghi `AttendanceRecord.timestamp` | Đã có từ U3 |
| Nginx (Reverse Proxy) | Điều hướng `/admin/attendance/*` → NestJS                                             | Đã có từ U1 |
| AWS S3                | `photoUrl` đã lưu trong DB — U5 không upload mới, chỉ trả URL                         | Đã có từ U3 |

## 3. Không cần Tài nguyên Hạ tầng Mới

- **Không cần thêm EC2 instance**: Tải Admin attendance thấp hơn Employee check-in/out.
- **Không cần thêm migration**: U5 chỉ cập nhật `timestamp` trên bảng hiện có — không thay đổi schema.
- **Không cần Redis/Cache**: Với < 100 users, Admin query phân trang là đủ.
- **Không cần S3 access mới**: U5 chỉ đọc URL đã lưu, không upload.
- **Không cần API Gateway thay đổi**: Route `/admin/attendance` được bảo vệ bởi AdminGuard — không cần cấu hình network layer riêng.

## 4. Biến Môi trường (Environment Variables)

Không có biến môi trường mới. Tái sử dụng:

| Variable            | Mục đích                    | Đã có từ |
| ------------------- | --------------------------- | -------- |
| `DATABASE_URL`      | PostgreSQL connection       | U1       |
| `JWT_ACCESS_SECRET` | Verify JWT trong AdminGuard | U1       |

## 5. Cân nhắc DB Index (Database Index)

Schema hiện tại đã có:

- `idx_attendance_sessions_user_status` — index trên `(userId, status)`

Với U5 (Admin filter theo date range và employeeId), query pattern chính:

```sql
WHERE date >= :startDate AND date <= :endDate AND userId = :employeeId
```

**Khuyến nghị**: Bổ sung index `(date DESC)` trên `attendance_sessions` nếu query Admin chậm hơn 500ms sau khi dữ liệu tăng lên. Không bắt buộc ở giai đoạn MVP với < 100 nhân viên.
