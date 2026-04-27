# Thực thể Domain (Domain Entities) - U2 Users

## Các thực thể chính (Entities)

### User

- **Mục đích**: Đại diện cho thông tin tài khoản và định danh của nhân sự trong hệ thống. (Mở rộng từ UserAccount của U1)
- **Thuộc tính bổ sung/cập nhật**:
  - `id`: string (UUID)
  - `username`: string (duy nhất, dùng để đăng nhập)
  - `phone`: string (duy nhất, dùng để liên lạc hoặc đăng nhập)
  - `full_name`: string (Họ và tên nhân viên - bắt buộc)
  - `employee_id`: string (Mã nhân viên - bắt buộc, duy nhất)
  - `passwordHash`: string (Mật khẩu đã mã hóa)
  - `role`: admin | employee (Quyền hạn hệ thống)
  - `deletedAt`: datetime | null (Dùng cho Soft Delete, nếu null là đang hoạt động)
- **Ràng buộc (Invariants)**:
  - `username`, `phone`, và `employee_id` phải là duy nhất trên toàn hệ thống (không tính các bản ghi đã bị soft delete).
  - Không thể truy vấn hay đăng nhập bằng tài khoản có `deletedAt` != null.

## Các Value Object

### UserCreationInput

- **Mục đích**: Dữ liệu đầu vào khi tạo tài khoản nhân viên mới.
- **Thuộc tính**:
  - `username`: string
  - `phone`: string
  - `full_name`: string
  - `employee_id`: string
  - `password`: string
  - `role`: string
- **Ràng buộc (Invariants)**:
  - `password` phải đáp ứng chính sách: tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, và số.

### UserUpdateInput

- **Mục đích**: Dữ liệu đầu vào khi cập nhật thông tin tài khoản.
- **Thuộc tính**:
  - `full_name`: string (optional)
  - `phone`: string (optional)
  - `role`: string (optional)
- **Ràng buộc (Invariants)**:
  - Chỉ cho phép cập nhật các trường không phải định danh duy nhất của hệ thống (username, employee_id không được phép đổi qua endpoint này).

### PasswordResetInput

- **Mục đích**: Dữ liệu đầu vào khi Admin đặt lại mật khẩu cho nhân viên.
- **Thuộc tính**:
  - `newPassword`: string
- **Ràng buộc (Invariants)**:
  - `newPassword` phải đáp ứng chính sách: tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, và số.
