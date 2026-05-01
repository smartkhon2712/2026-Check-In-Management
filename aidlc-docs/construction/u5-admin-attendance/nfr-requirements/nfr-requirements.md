# NFR Requirements - Unit 5 (u5-admin-attendance)

## 1. Hiệu suất (Performance)

- **Tải trọng**: U5 phục vụ Admin — tần suất thấp hơn Employee. Với < 100 nhân viên, dữ liệu tổng hợp ước tính không quá vài nghìn bản ghi.
- **Thời gian phản hồi**: `GET /admin/attendance` phải phản hồi trong < 500ms (phân trang, tối đa 100 bản ghi/trang).
- **`PATCH /admin/attendance/:sessionId`**: Thao tác ghi nhẹ (cập nhật 1-2 timestamp trong transaction) — phản hồi < 300ms.
- **Index DB**: Tận dụng index `idx_attendance_sessions_user_status` từ U3. Bổ sung composite index `(date, userId)` nếu query chậm.

## 2. Bảo mật (Security)

- **Phân quyền**: `AdminGuard` kiểm tra JWT + `role === 'ADMIN'` trước khi vào bất kỳ handler nào trong module.
- **Không Data Scoping theo userId**: Đây là quyết định có chủ đích — Admin được xem tất cả. Không có rủi ro data leakage giữa nhân viên.
- **Validation Input**: `AdminUpdateAttendanceDto` sử dụng `class-validator` để validate kiểu dữ liệu và range. Tất cả validation lỗi trả về 400 với error code rõ ràng.
- **SQL Injection Prevention**: Toàn bộ query qua Prisma ORM — không có raw SQL. Prisma parameterizes tất cả inputs.
- **Giới hạn ghi**: `PATCH` chỉ cập nhật `timestamp` — không thay đổi `type`, `photoUrl`, `latitude`, `longitude`.

## 3. Độ sẵn sàng (Availability)

- U5 phụ thuộc vào PostgreSQL (RDS). Nếu DB không khả dụng → 503.
- U5 phụ thuộc vào `GET /users` để lấy danh sách nhân viên cho filter — nếu endpoint này lỗi, filter dropdown không tải được nhưng chức năng xem danh sách vẫn hoạt động.
- Không phụ thuộc S3 trực tiếp — URL ảnh đã lưu trong DB.

## 4. Khả năng Bảo trì (Maintainability)

- Logic tập trung trong `AdminAttendanceService` — tách biệt hoàn toàn với `AttendanceService` (Employee).
- Validation logic nằm trong DTO và service layer — dễ unit test riêng.
- Audit hook sử dụng Port/Adapter pattern — dễ swap `NullAuditAdapter` thành thực tế sau này.

## 5. Khả năng Mở rộng (Extensibility)

- `AuditPort` (interface) + `NullAuditAdapter` (implementation mặc định) được inject vào `AdminAttendanceService`.
- Khi cần triển khai Audit trail thực (Epic 6), chỉ cần tạo `RealAuditAdapter` và swap module configuration.
