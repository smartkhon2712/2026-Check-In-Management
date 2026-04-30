# NFR Requirements - Unit 3 (u3-attendance)

## 1. Hiệu suất (Performance & Scalability)
- **Tải trọng đỉnh (Peak Load):** Dưới 100 truy cập đồng thời trong giờ cao điểm (sáng check-in, chiều check-out). Với mức tải này, hệ thống cơ sở (kiến trúc đơn khối Monolith) hoàn toàn đáp ứng tốt mà không cần tối ưu hóa nâng cao về hàng đợi (Queue) hay load balancer chịu tải lớn.
- **Thời gian phản hồi (Response Time):** Đảm bảo API check-in/check-out phản hồi trong dưới 2 giây đối với môi trường mạng ổn định (phần lớn thời gian phụ thuộc vào quá trình upload ảnh tới S3).

## 2. Lưu trữ (Storage)
- **Chiến lược:** Lưu trữ ảnh check-in/check-out vĩnh viễn (không xóa).
- **Quản lý dung lượng:** Yêu cầu frontend phải nén ảnh (< 1MB) trước khi gửi lên server nhằm tiết kiệm băng thông và dung lượng lưu trữ trên S3, đồng thời giúp API phản hồi nhanh hơn.

## 3. Độ sẵn sàng (Availability & Fault Tolerance)
- **Xử lý sự cố Storage:** Nếu dịch vụ lưu trữ (S3) bất ngờ bị lỗi không thể kết nối ngay lúc cao điểm, hệ thống vẫn sẽ cho phép ghi nhận Check-in (lưu giữ thời gian và GPS) vào Database, nhưng bỏ qua ảnh (đánh dấu `photoUrl` là `null` hoặc một chuỗi thông báo lỗi đặc biệt). Mục tiêu: Đảm bảo nhân viên không bị trễ giờ do lỗi hạ tầng.
- **Dự phòng lỗi (Fallback):** API Check-in/Check-out cần được xử lý try-catch bao bọc kỹ càng xung quanh đoạn mã upload ảnh lên storage, không để lỗi upload làm gián đoạn việc lưu bản ghi điểm danh xuống database.

## 4. Bảo mật (Security)
- Toàn bộ thao tác điểm danh yêu cầu Access Token (bảo vệ bằng AuthGuard từ Unit 1).
- (Trong phạm vi hiện tại, tọa độ GPS do thiết bị gửi lên chỉ được ghi nhận chứ chưa có logic chặn spoofing hay geofencing).
