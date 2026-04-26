# Mô hình Logic Nghiệp vụ (Business Logic Model) - U1 Auth

## Luồng nghiệp vụ cốt lõi (Core Workflows)

### WF-1: Đăng nhập (username/phone + mật khẩu)

1. Nhận yêu cầu `LoginRequestDto(loginId, password)`.
2. Chuẩn hóa (Normalize) `loginId` thành định dạng `LoginIdentifier`.
3. Tra cứu người dùng bằng `loginId` qua bảng `Users`.
4. Xác minh (Verify) mật khẩu so với `passwordHash` (bằng bcrypt).
5. Nếu hợp lệ, phát hành cặp token (access token + refresh token).
6. Trả về `TokenPairResponseDto`.

### WF-2: Xử lý lỗi đăng nhập

1. Xác thực (Validate) các trường đầu vào.
2. Nếu `loginId` hoặc `password` bị thiếu -> trả về lỗi validation.
3. Nếu không tìm thấy người dùng hoặc mật khẩu không khớp -> trả về lỗi xác thực thất bại chung chung (tránh lộ tài khoản).

### WF-3: Đổi mật khẩu (Change Password)

1. Xác thực context người dùng từ access token.
2. Nhận yêu cầu `ChangePasswordRequestDto(currentPassword, newPassword)`.
3. Xác minh `currentPassword` có khớp với hiện tại không.
4. Kiểm tra `newPassword` theo chính sách mật khẩu tối thiểu.
5. Mã hóa (hash) mật khẩu mới và cập nhật vào thông tin người dùng.
6. Trả về trạng thái thao tác thành công.

### WF-4: Refresh Token

1. Nhận yêu cầu `RefreshTokenRequestDto(refreshToken)`.
2. Kiểm tra chữ ký, thời hạn và tính hợp lệ của token id.
3. Tải context người dùng.
4. Phát hành cặp token mới (cơ chế rotation).
5. Trả về cặp token mới.

### WF-5: Đăng xuất (Logout)

1. Nhận yêu cầu đăng xuất đi kèm context người dùng.
2. Vô hiệu hóa refresh token hiện tại (hoặc chuyển sang trạng thái đã thu hồi - revoked).
3. Trả về trạng thái thao tác thành công.

## Chuyển đổi trạng thái (State Transitions)

- Ẩn danh (Anonymous) -> Đã xác thực (Authenticated) (sau khi WF-1 thành công)
- Đã xác thực -> Đã xác thực (WF-4 rotation)
- Đã xác thực -> Ẩn danh (WF-5 đăng xuất thành công)
