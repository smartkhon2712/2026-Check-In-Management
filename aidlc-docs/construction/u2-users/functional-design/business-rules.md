# Quy tắc Nghiệp vụ (Business Rules) - U2 Users

## Quy tắc Kiểm tra Hợp lệ (Validation Rules)

1. **Chính sách Mật khẩu (Password Policy)**:
   - Áp dụng cho cả luồng Tạo tài khoản và Đặt lại mật khẩu.
   - Độ dài: Tối thiểu 8 ký tự.
   - Bắt buộc phải có: Ít nhất 1 chữ hoa, 1 chữ thường, và 1 chữ số.

2. **Quy tắc Duy nhất (Uniqueness Rules)**:
   - `username`: Duy nhất trên toàn hệ thống.
   - `phone`: Duy nhất trên toàn hệ thống.
   - `employee_id`: Duy nhất trên toàn hệ thống.

3. **Bảo vệ Dữ liệu (Data Protection)**:
   - Quá trình trả về dữ liệu User qua API tuyệt đối KHÔNG ĐƯỢC bao gồm trường `passwordHash`.

4. **Xóa mềm (Soft Delete)**:
   - Không thực hiện lệnh `DELETE` vật lý trên Database đối với bảng `users`.
   - Cập nhật trường `deletedAt` với timestamp hiện tại.
   - Các logic lấy danh sách, đăng nhập, hay thao tác phải loại bỏ những record có `deletedAt != null`.

## Quy tắc Phân quyền (Authorization Rules)

1. **Role Access**: Toàn bộ các API endpoint thuộc Unit 2 (CRUD Users, Reset Password) chỉ cho phép tài khoản có `role = 'ADMIN'` truy cập. Nếu `role = 'USER'` hoặc không có token, trả về HTTP Status `403 FORBIDDEN` / `401 UNAUTHORIZED`.

## Quy tắc Trạng thái Hợp lệ (State Transitions)

1. **Admin tự xóa**: Một tài khoản Admin không được phép tự xóa chính nó qua API `DELETE /users/:id` (để tránh trường hợp hệ thống không còn admin nào).
2. **Hủy phiên đăng nhập sau reset**: Khi mật khẩu của nhân viên bị Admin reset, toàn bộ các refresh token thuộc về nhân viên đó phải bị thu hồi (`revoked = true` hoặc xóa) để buộc họ đăng nhập lại.
