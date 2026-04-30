# NFR Requirements - Unit 4 (u4-history)

## 1. Hiệu suất (Performance & Scalability)

- **Tải trọng:** U4 là tính năng đọc thuần túy (read-only). Với < 100 nhân viên, tải truy vấn lịch sử rất nhẹ — không đòi hỏi tối ưu hóa phức tạp.
- **Thời gian phản hồi:** API `GET /attendance/history` cần phản hồi trong dưới 500ms trong điều kiện bình thường (dữ liệu được phân trang, mỗi lần tải tối đa 100 bản ghi).
- **Index DB:** Tận dụng index có sẵn `idx_attendance_sessions_user_status` trên bảng `attendance_sessions`. Prisma query lọc theo `userId` + `date` sẽ hiệu quả.
- **Không cần caching:** Với quy mô < 100 users và tính năng đọc đơn giản, không cần Redis hay bất kỳ tầng cache nào.

## 2. Bảo mật (Security)

- **Xác thực bắt buộc:** `GET /attendance/history` được bảo vệ bởi `AccessTokenGuard` (JWT) từ Unit 1.
- **Phân quyền dữ liệu (Data Scoping):** `userId` lấy từ JWT payload — không bao giờ từ query parameter. Điều này đảm bảo nhân viên A không thể xem lịch sử của nhân viên B.
- **Không có dữ liệu nhạy cảm:** Phản hồi chỉ chứa dữ liệu chấm công (ngày giờ, GPS, URL ảnh). Không trả về thông tin cá nhân nhạy cảm.

## 3. Độ sẵn sàng (Availability)

- U4 phụ thuộc vào Database (RDS PostgreSQL). Nếu DB không khả dụng, API trả về 503.
- Không có phụ thuộc vào S3 (URL ảnh đã được lưu sẵn trong DB). Lịch sử vẫn trả về ngay cả khi S3 bị lỗi.

## 4. Khả năng Bảo trì (Maintainability)

- Logic query tập trung trong `AttendanceService.getHistory()` — dễ unit test.
- Tham số phân trang được validate bởi NestJS ValidationPipe (`class-validator`).
- Sử dụng `class-transformer` để transform Prisma entity sang DTO trước khi trả về.
