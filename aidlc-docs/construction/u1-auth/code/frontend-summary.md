# Tóm tắt Frontend (Frontend Summary) - u1-auth

Các component đã triển khai:

- `LoginForm` (Biểu mẫu đăng nhập)
- `LoginErrorBanner` (Biểu ngữ lỗi đăng nhập)
- `ChangePasswordForm` (Biểu mẫu đổi mật khẩu)

Các service/hook đã triển khai:

- Trình bọc dịch vụ `authApi` cho các điểm cuối xác thực (auth endpoints)
- Hook `useAuth` xử lý luồng đăng nhập và lưu trữ token cục bộ (local token storage)

Các selector thân thiện với kiểm thử tự động (Automation-friendly selectors):

- Thuộc tính `data-testid` đã được thêm vào tất cả các phần tử tương tác:
  - `login-form-submit-button`
  - `login-form-loginid-input`
  - `login-form-password-input`
  - `change-password-form-submit-button`
  - `change-password-form-current-input`
  - `change-password-form-new-input`
  - `change-password-form-confirm-input`
