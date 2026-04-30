# Unit 4 - Functional Design Plan (u4-history)

## Mục tiêu (Objectives)

Thiết kế logic nghiệp vụ, quy tắc dữ liệu, và mô hình thành phần giao diện cho tính năng **Lịch sử Chấm công Cá nhân** (Attendance History) dành cho nhân viên (Unit 4).

## Các bước thực hiện (Execution Steps)

- [x] Phân tích các câu chuyện người dùng (E2-S1, E2-S2, E2-E1)
- [x] Xác định luồng truy vấn lịch sử (Query Flow) và phân trang (Pagination)
- [x] Xác định các quy tắc nghiệp vụ (Bộ lọc ngày, quyền truy cập, Empty State)
- [x] Phác thảo cấu trúc thành phần giao diện (Frontend Components) cho màn hình lịch sử
- [x] Thu thập câu trả lời cho các câu hỏi làm rõ (Clarification Questions)
- [x] Tạo các tài liệu thiết kế chức năng (business-logic-model.md, business-rules.md, domain-entities.md, frontend-components.md)

## Các câu hỏi làm rõ (Clarification Questions)

**Câu 1: Đơn vị hiển thị lịch sử**
Dữ liệu nào được hiển thị trong danh sách lịch sử?
A) Mỗi dòng trong danh sách là một **AttendanceSession** (cặp Check-in + Check-out), hiển thị ngày, giờ Check-in, giờ Check-out, trạng thái.
B) Mỗi dòng là một **AttendanceRecord** đơn lẻ (chỉ Check-in hoặc chỉ Check-out).
C) Khác.
[Answer]: A

**Câu 2: Chiến lược phân trang (Pagination)**
Làm thế nào để xử lý danh sách dài?
A) Phân trang với `page` và `limit` (ví dụ: mặc định 10 items/trang).
B) Cuộn vô hạn (Infinite scroll), tải thêm khi cuộn.
C) Hiển thị tất cả (không phân trang), phù hợp khi dữ liệu không nhiều.
[Answer]: A

**Câu 3: Bộ lọc ngày (Date Filter)**
Bộ lọc ngày hoạt động như thế nào?
A) Lọc theo khoảng ngày: `startDate` và `endDate` (cả hai đều tùy chọn).
B) Lọc theo tháng: chọn tháng/năm, hiển thị toàn bộ lịch sử trong tháng đó.
C) Lọc theo ngày cụ thể: chỉ xem 1 ngày được chọn.
[Answer]: A

**Câu 4: Sắp xếp kết quả (Sort Order)**
Danh sách sắp xếp theo thứ tự nào?
A) Mới nhất trước (Descending by date).
B) Cũ nhất trước (Ascending by date).
C) Người dùng có thể chọn.
[Answer]: A

**Câu 5: Xử lý phiên chưa kết thúc (Open Session) trong lịch sử**
Nếu một `AttendanceSession` đang ở trạng thái `OPEN` (chưa Check-out), có hiện trong lịch sử không?
A) Có, hiển thị session `OPEN` với trường Check-out là trống/dash.
B) Không, chỉ hiển thị session `COMPLETED`.
[Answer]: A
