# NFR Requirements Plan - Unit 2 (Quản lý Người dùng)

## NFR Assessment Goals

- [ ] Xác định yêu cầu hiệu năng và mở rộng (Scalability & Performance) cho tính năng danh sách nhân viên.
- [ ] Xác định yêu cầu bảo mật (Security) cho các thao tác nhạy cảm như Reset Password và cập nhật quyền hạn.
- [ ] Xác định yêu cầu theo dõi hệ thống (Audit & Reliability) cho các thao tác làm thay đổi dữ liệu nhân sự.
- [ ] Xác nhận Tech Stack tương thích với hệ thống hiện tại.

## Clarification Questions

**Câu hỏi 1: Quy mô dữ liệu (Scalability & Performance)**
Hệ thống dự kiến quản lý khoảng bao nhiêu nhân viên? Việc này sẽ quyết định chúng ta có bắt buộc phải làm tính năng phân trang (pagination) và tìm kiếm (search) ở phía Server-side (Database) hay có thể gửi toàn bộ danh sách về Frontend để Frontend tự phân trang?
[Answer]: Tối đa 1000 nhân viên. Nên có pagination và search ở phía Server.

**Câu hỏi 2: Ghi log Audit (Security & Reliability)**
Các thao tác nhạy cảm của Admin như: Tạo nhân viên, Sửa thông tin, Xóa nhân viên, và Đặt lại mật khẩu có yêu cầu bắt buộc phải lưu Audit Log (Ghi nhận lại AI đã làm gì, vào thời gian nào, địa chỉ IP nào) ở thời điểm này (MVP) không, hay có thể để sau?
[Answer]: Để làm sau

**Câu hỏi 3: Rate Limiting (Security)**
Để chống việc lạm dụng API (ví dụ spam gọi API tạo tài khoản hoặc đặt lại mật khẩu liên tục), hệ thống có cần thiết lập Rate Limiting (giới hạn số yêu cầu trong 1 phút) cho các API của Unit 2 này không?
[Answer]: Có
