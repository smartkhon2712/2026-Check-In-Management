# Functional Design Plan - Unit 2 (Quản lý Người dùng)

## Business Logic & Domain Models

- [ ] Xác định cấu trúc thực thể `User` (các trường thông tin: họ tên, mã nhân viên, số điện thoại, quyền hạn).
- [ ] Thiết kế logic xử lý trùng lặp `username` (hoặc `phone`) khi tạo tài khoản mới.
- [ ] Thiết kế luồng cho "Tạo tài khoản nhân viên" (A1-S1).
- [ ] Thiết kế luồng "Cập nhật thông tin tài khoản" (A1-S2).
- [ ] Thiết kế luồng "Xóa tài khoản nhân viên" (A1-S3) - xem xét cơ chế Soft Delete vs Hard Delete.
- [ ] Thiết kế luồng "Đặt lại mật khẩu" (A1-S4) - cơ chế tạo mật khẩu và trả về cho admin.

## Business Rules & Validations

- [ ] Định nghĩa các luật kiểm tra hợp lệ (validation rules) cho các trường thông tin (độ dài mật khẩu, định dạng số điện thoại, v.v.).
- [ ] Định nghĩa quyền truy cập: Chỉ user có role `ADMIN` mới được gọi các endpoint của U2.

## API Integration & Frontend Components

- [ ] Xác định các component UI cần thiết (Danh sách nhân viên, Form Thêm/Sửa, Modal xác nhận xóa, Modal đặt lại mật khẩu).
- [ ] Định nghĩa các API endpoints (`GET /users`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id`, `POST /users/:id/reset-password`).

## Clarification Questions

**Câu hỏi 1: Trường thông tin của Nhân viên**
Để tạo tài khoản nhân viên, hệ thống hiện đang dùng `username` (hoặc có thể là `phone` làm định danh đăng nhập). Ngoài ra, chúng ta cần những thông tin cơ bản nào khác (ví dụ: Họ tên, Mã nhân viên, Số điện thoại, Email, Phòng ban)? Có trường nào là bắt buộc không?
[Answer]: Các trường bắt buộc: họ tên (full_name), mã nhân viên (employee_id), số điện thoại (phone).

**Câu hỏi 2: Xóa tài khoản nhân viên (A1-S3)**
Khi Admin "xóa" tài khoản nhân viên, hệ thống nên xóa vĩnh viễn khỏi cơ sở dữ liệu (Hard Delete) hay chỉ đánh dấu là đã vô hiệu hóa/đã nghỉ việc (Soft Delete) để đảm bảo lịch sử chấm công trước đó của họ không bị mất tham chiếu?
[Answer]: Soft Delete

**Câu hỏi 3: Đặt lại mật khẩu (A1-S4)**
Khi Admin thực hiện "Đặt lại mật khẩu", Admin sẽ tự nhập mật khẩu mới cho nhân viên hay hệ thống sẽ tự động sinh ra một mật khẩu ngẫu nhiên và hiển thị cho Admin để Admin báo lại cho nhân viên?
[Answer]: Admin sẽ tự nhập mật khẩu mới cho nhân viên, mật khẩu mới phải thỏa mãn các quy tắc: tối thiểu 8 ký tự, bao gồm chữ hoa, chữ thường và số.
