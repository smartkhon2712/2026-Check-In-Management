# NFR Design Plan - Unit 3 (u3-attendance)

## Mục tiêu (Objectives)

Thiết kế các mẫu kiến trúc phi chức năng (NFR Design Patterns) và các thành phần logic (Logical Components) để đáp ứng các yêu cầu về hiệu năng, độ sẵn sàng và lưu trữ đã được thống nhất ở giai đoạn trước.

## Các bước thực hiện (Execution Steps)

- [ ] Áp dụng mẫu kiến trúc Fallback (Graceful Degradation) cho dịch vụ Storage.
- [ ] Áp dụng mẫu kiến trúc Retry cho các thao tác mạng bên thứ 3 (S3).
- [ ] Xem xét mẫu Rate Limiting để bảo vệ API Check-in/Check-out.
- [ ] Thu thập câu trả lời cho các câu hỏi làm rõ (Clarification Questions).
- [ ] Tạo tài liệu `nfr-design-patterns.md` và `logical-components.md`.

## Các câu hỏi làm rõ (Clarification Questions)

**DIRECTIVE**: Vui lòng trả lời các câu hỏi sau để làm rõ các chi tiết NFR Design.

**Câu 1: Về mẫu kiến trúc Retry (Retry Pattern)**
Khi thao tác upload ảnh lên S3 gặp lỗi mạng chập chờn, hệ thống có nên thử lại (Retry) trước khi áp dụng cơ chế Fallback (chấp nhận Check-in không có ảnh) không?
A) Không cần Retry, nếu lỗi thì lập tức bỏ qua ảnh và đánh dấu là "Lỗi Storage" để tăng tốc độ phản hồi.
B) Có, nên thử lại nhanh 1-2 lần (ví dụ: cách nhau 500ms) trước khi bỏ cuộc, vì lỗi mạng có thể chỉ là nhất thời.
C) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 2: Về mẫu thiết kế Hạn mức (Rate Limiting Pattern)**
API Check-in/Check-out có cần áp dụng Rate Limit (giới hạn số lượt gọi) không?
A) Không cần thiết trong MVP, vì chúng ta đã chặn người dùng Check-in nhiều lần qua validation tính vẹn toàn session.
B) Có, nên áp dụng Rate Limit ở mức Network/Controller (ví dụ: tối đa 5 requests/phút/IP) để chống spam request độc hại.
C) Khác (Vui lòng giải thích).
[Answer]: A
