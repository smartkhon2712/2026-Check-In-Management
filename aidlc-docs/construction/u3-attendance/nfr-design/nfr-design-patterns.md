# NFR Design Patterns - Unit 3 (u3-attendance)

## 1. Mẫu Fallback (Graceful Degradation)
- **Mục tiêu**: Đảm bảo nhân viên không bị trễ giờ check-in do lỗi hệ thống lưu trữ ảnh (S3).
- **Thiết kế**:
  - Tại tầng Controller/Service xử lý Check-in/Check-out, lệnh gọi dịch vụ lưu trữ ảnh (StorageService) sẽ được bọc trong khối `try-catch`.
  - Nếu quá trình tải ảnh bị lỗi (Exception do timeout, sai credentials, sập server storage), hệ thống **bỏ qua lỗi này** (không Retry) và gán `photoUrl = null`.
  - Hệ thống vẫn tiếp tục tiến trình: ghi nhận giờ và tọa độ GPS vào bảng `AttendanceRecord` trong database.
  - Phản hồi HTTP 200 OK về cho Client, giúp nhân viên hoàn tất thao tác kịp thời.

## 2. Mẫu Hạn mức (Rate Limiting)
- **Mục tiêu**: Hạn chế Spam request.
- **Thiết kế**: Theo đánh giá MVP, tính năng này được **loại bỏ** (không sử dụng API Gateway Rate Limit hay `ThrottlerModule`). Hệ thống tin cậy vào việc "Validation tính vẹn toàn Session" (một người không thể tạo 2 session mở cùng lúc) để chống việc Spam Check-in nhiều lần.

## 3. Mẫu Đồng bộ hóa (Synchronous Pattern)
- **Thiết kế**: Quá trình xử lý Check-in/Check-out được chạy hoàn toàn theo mô hình Synchronous Request-Response truyền thống (chờ Upload xong hoặc lỗi -> chờ Ghi Database -> Trả về Client) để giảm thiểu sự phức tạp cho hệ thống dưới 100 truy cập đồng thời. Không sử dụng Message Broker (RabbitMQ/Kafka).
