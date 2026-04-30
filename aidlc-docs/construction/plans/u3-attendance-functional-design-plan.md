# Unit 3 - Functional Design Plan (u3-attendance)

## Mục tiêu (Objectives)

Thiết kế logic nghiệp vụ, quy tắc dữ liệu, và mô hình thực thể cho tính năng Chấm công (Check-in/Check-out) dành cho nhân viên (Unit 3).

## Các bước thực hiện (Execution Steps)

- [ ] Phân tích các câu chuyện người dùng (E1-S1, E1-S2, E1-S3, E1-E1, E1-E2)
- [ ] Xác định cấu trúc thực thể Attendance (Check-in, Check-out, Session)
- [ ] Xác định các quy tắc nghiệp vụ (Validation tọa độ GPS, ảnh bằng chứng, tính vẹn toàn session)
- [ ] Phác thảo cấu trúc thành phần giao diện (Frontend Components) cho chức năng Check-in/Check-out
- [ ] Tích hợp giải pháp tải ảnh (Storage Adapter)
- [ ] Thu thập câu trả lời cho các câu hỏi làm rõ (Clarification Questions)
- [ ] Tạo các tài liệu thiết kế chức năng (business-logic-model.md, business-rules.md, domain-entities.md, frontend-components.md)

## Các câu hỏi làm rõ (Clarification Questions)

**DIRECTIVE**: Vui lòng trả lời các câu hỏi sau để làm rõ các chi tiết thiết kế nghiệp vụ của chức năng Chấm công.

**Câu 1: Về tọa độ GPS khi chấm công**
Hệ thống cần yêu cầu GPS chính xác ở mức độ nào?
A) Chỉ cần ghi nhận tọa độ thiết bị gửi lên, không giới hạn vị trí (No Geofencing).
B) Cần kiểm tra tọa độ có nằm trong bán kính cho phép của một vị trí văn phòng/công trường cụ thể không (Geofencing).
C) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 2: Về tính vẹn toàn của phiên làm việc (Session Integrity)**
Một "phiên đang mở" (open session) được định nghĩa là gì?
A) Là một record chấm công đã có giờ Check-in nhưng chưa có giờ Check-out trong cùng một ngày. Nhân viên không thể tạo Check-in mới nếu phiên cũ chưa được Check-out.
B) Nhân viên chỉ được Check-in 1 lần mỗi ngày, và Check-out 1 lần vào cuối ngày.
C) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 3: Về tải lên ảnh bằng chứng (Image Upload)**
Ảnh bằng chứng (ảnh selfie tại nơi làm việc) sẽ được xử lý như thế nào ở phía client trước khi gửi lên server?
A) Client nén ảnh xuống một kích thước nhỏ gọn (VD: dưới 1MB) và gửi qua FormData (multipart/form-data).
B) Client gửi ảnh nguyên gốc qua FormData, server sẽ lo việc nén.
C) Client chuyển ảnh thành chuỗi Base64 và gửi kèm payload JSON.
D) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 4: Xử lý khi lỗi mạng/GPS (Offline/Error Handling)**
Nếu nhân viên không lấy được dữ liệu GPS hoặc không upload được ảnh, hành vi mong muốn là gì?
A) Báo lỗi và chặn toàn bộ việc thao tác Check-in/Check-out. Nhân viên phải thử lại khi có mạng/GPS.
B) Cho phép lưu tạm (Offline) trên thiết bị, và tự động đồng bộ khi có mạng (phức tạp hơn).
C) Vẫn cho phép Check-in/Check-out nhưng đánh dấu trạng thái là "Thiếu bằng chứng/GPS" để Admin duyệt lại sau.
[Answer]: A
