# Infrastructure Design - Unit 4 (u4-history)

## 1. Tổng quan (Overview)

Unit 4 là tính năng đọc thuần túy (read-only) và **không yêu cầu bất kỳ thay đổi hạ tầng nào** so với U1, U2, U3. Toàn bộ hạ tầng đã được định nghĩa và triển khai trong các unit trước.

## 2. Tái sử dụng Hạ tầng Hiện có (Reused Infrastructure)

| Dịch vụ               | Mục đích trong U4                               | Trạng thái  |
| --------------------- | ----------------------------------------------- | ----------- |
| AWS EC2 (1 instance)  | Chạy NestJS (Backend) và Next.js (Frontend)     | Đã có từ U1 |
| AWS RDS PostgreSQL    | Lưu trữ AttendanceSession + AttendanceRecord    | Đã có từ U3 |
| Nginx (Reverse Proxy) | Điều hướng traffic Frontend/Backend             | Đã có từ U1 |
| AWS S3                | URL ảnh check-in/check-out đã được lưu trong DB | Đã có từ U3 |

## 3. Không cần Tài nguyên Hạ tầng Mới

- **Không cần thêm EC2 instance**: Tải đọc thêm từ U4 không đáng kể.
- **Không cần thêm index DB**: Index `idx_attendance_sessions_user_status` từ U3 đủ dùng cho query lịch sử. Có thể bổ sung index trên cột `date` nếu cần sau.
- **Không cần S3 access**: U4 không upload ảnh, chỉ trả lại URL đã lưu.
- **Không cần Redis/Cache**: Quy mô < 100 users không cần cache layer.

## 4. Biến Môi trường (Environment Variables)

Không có biến môi trường mới. Tái sử dụng:

- `DATABASE_URL` (RDS PostgreSQL connection string) — đã có từ U1.
- `JWT_ACCESS_SECRET` — đã có từ U1.
