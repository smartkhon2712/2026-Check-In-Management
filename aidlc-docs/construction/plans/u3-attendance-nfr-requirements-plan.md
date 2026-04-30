# NFR Requirements Plan - Unit 3 (u3-attendance)

## Mục tiêu (Objectives)

Đánh giá và xác định các yêu cầu phi chức năng (Non-Functional Requirements) bao gồm hiệu năng, mở rộng, lưu trữ và bảo mật cho chức năng Chấm công.

## Các bước thực hiện (Execution Steps)

- [ ] Phân tích các giới hạn kỹ thuật từ tài liệu Steering (tech.md).
- [ ] Xác định yêu cầu hiệu năng (Peak load xử lý Check-in đầu giờ).
- [ ] Xác định yêu cầu lưu trữ và mở rộng (Dung lượng ảnh, chiến lược lưu trữ S3).
- [ ] Xác định yêu cầu bảo mật (Tính toàn vẹn dữ liệu GPS/Ảnh).
- [ ] Thu thập câu trả lời cho các câu hỏi làm rõ (Clarification Questions).
- [ ] Tạo tài liệu `nfr-requirements.md` và `tech-stack-decisions.md`.

## Các câu hỏi làm rõ (Clarification Questions)

**DIRECTIVE**: Vui lòng trả lời các câu hỏi sau để làm rõ các yêu cầu NFR cho chức năng Chấm công.

**Câu 1: Yêu cầu về Hiệu năng (Performance / Peak Load)**
Trong khoảng thời gian cao điểm (ví dụ: 8:00 AM lúc mọi người đồng loạt Check-in), hệ thống dự kiến phải xử lý bao nhiêu lượt truy cập đồng thời?
A) Dưới 100 lượt truy cập đồng thời (Quy mô nhỏ, hệ thống cơ bản đáp ứng tốt).
B) Khoảng 1.000 lượt truy cập đồng thời (Cần tối ưu connection pool DB và storage upload).
C) Rất lớn, trên 10.000 lượt truy cập đồng thời (Cần có giải pháp hàng đợi Queue cho upload ảnh).
[Answer]: A

**Câu 2: Chiến lược lưu trữ dữ liệu Ảnh (Storage Strategy)**
Ảnh bằng chứng (dù đã được nén <1MB) sẽ tốn dung lượng khá lớn theo thời gian. Chiến lược lưu trữ lâu dài của hệ thống là gì?
A) Lưu trữ vĩnh viễn không xóa.
B) Chỉ cần giữ ảnh trực tuyến (S3 Standard) trong một thời gian nhất định (ví dụ: 3 tháng), sau đó tự động xóa hoặc chuyển sang lưu trữ giá rẻ (S3 Glacier) vì thường chỉ kiểm tra lịch sử gần đây.
C) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 3: Xử lý sự cố dịch vụ Storage (Availability)**
Nếu hệ thống hoạt động bình thường nhưng dịch vụ lưu trữ ảnh (S3) bất ngờ bị lỗi không thể kết nối ngay lúc cao điểm, hệ thống nên làm gì?
A) Báo lỗi "Lỗi máy chủ" và chặn hoàn toàn thao tác Check-in của nhân viên lúc đó.
B) Vẫn cho phép ghi nhận Check-in (có giờ và GPS) vào Database, nhưng bỏ qua ảnh (hoặc đánh dấu là lỗi tải ảnh) để nhân viên không bị trễ giờ.
C) Khác (Vui lòng giải thích).
[Answer]: B
