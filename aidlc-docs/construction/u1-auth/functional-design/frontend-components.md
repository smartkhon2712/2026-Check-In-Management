# Thành phần Frontend (Frontend Components) - U1 Auth

## Phân cấp Component (Component Hierarchy)

- `AuthPageContainer`
  - `LoginForm`
    - `LoginIdField`
    - `PasswordField`
    - `SubmitButton`
  - `LoginErrorBanner`
- `ChangePasswordPage`
  - `ChangePasswordForm`
    - `CurrentPasswordField`
    - `NewPasswordField`
    - `ConfirmNewPasswordField`
    - `SubmitButton`

## Trách nhiệm của từng Component

### AuthPageContainer

- Quản lý trạng thái (state) cấp độ trang và định tuyến (routing) cho phần xác thực.
- Chuyển hướng người dùng đã xác thực ra khỏi trang đăng nhập (redirect to dashboard/attendance).

### LoginForm

- Thu thập `loginId` và `password`.
- Kích hoạt yêu cầu API đăng nhập.
- Vô hiệu hóa nút Submit trong khi chờ phản hồi từ API (pending state).

### LoginErrorBanner

- Hiển thị các thông báo lỗi xác thực hoặc lỗi validation chung chung.

### ChangePasswordForm

- Kiểm tra (validate) ràng buộc form cục bộ (bắt buộc nhập, mật khẩu mới khác mật khẩu cũ, mật khẩu xác nhận trùng khớp).
- Kích hoạt API đổi mật khẩu.

## Mô hình Trạng thái (State Model)

- `authStatus`: idle | submitting | authenticated | error
- `loginFormState`:
  - `loginId`: string
  - `password`: string
- `changePasswordFormState`:
  - `currentPassword`: string
  - `newPassword`: string
  - `confirmNewPassword`: string
- `errorState`:
  - `code`: VALIDATION | AUTH_FAILED | NETWORK
  - `message`: string

## Luồng Tương tác của Người dùng (User Interaction Flows)

1. **Luồng Đăng nhập (Login flow)**:
   - Người dùng nhập `loginId`/`password` -> Bấm Submit -> Chờ xử lý (pending) -> Thành công, lưu tokens -> Điều hướng đến Dashboard.
2. **Luồng Lỗi Đăng nhập (Login failure flow)**:
   - Gửi thông tin không hợp lệ -> Hiện banner lỗi chung chung -> Cho phép nhập lại.
3. **Luồng Đổi mật khẩu (Change password flow)**:
   - Nhập thông tin cũ/mới/xác nhận -> Xác thực cục bộ -> Gửi API -> Thông báo thành công (toast) và có thể yêu cầu đăng nhập lại (tùy chọn).

## Quy tắc Kiểm tra Form (Form Validation Rules)

- `loginId` bắt buộc nhập.
- `password` bắt buộc nhập.
- `currentPassword` bắt buộc nhập khi đổi mật khẩu.
- `newPassword` bắt buộc nhập và phải đáp ứng chuẩn mẫu (pattern) tối thiểu.
- `newPassword` phải khác với `currentPassword`.
- `confirmNewPassword` bắt buộc phải trùng khớp với `newPassword`.

## Điểm tích hợp API (API Integration Points)

- `POST /auth/login`
- `POST /auth/change-password`
- `POST /auth/refresh-token`
- `POST /auth/logout`
