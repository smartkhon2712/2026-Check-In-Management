# Thực thể Domain (Domain Entities) - U1 Auth

## Các thực thể chính (Entities)

### UserAccount

- **Mục đích**: Đại diện cho tài khoản xác thực của người dùng.
- **Thuộc tính**:
  - `id`: string
  - `username`: string (duy nhất)
  - `phone`: string
  - `passwordHash`: string
  - `role`: admin | employee
  - `status`: active | locked (chuẩn bị cho tương lai)
- **Ràng buộc (Invariants)**:
  - Phải có ít nhất một định danh hợp lệ (`username` hoặc `phone`).
  - `passwordHash` không được rỗng.

### AuthSession

- **Mục đích**: Đại diện cho trạng thái phiên đăng nhập logic của người dùng.
- **Thuộc tính**:
  - `userId`: string
  - `issuedAt`: datetime
  - `accessTokenExpiry`: datetime
  - `refreshTokenExpiry`: datetime
  - `refreshTokenId`: string
- **Ràng buộc (Invariants)**:
  - `accessTokenExpiry` < `refreshTokenExpiry`.
  - `refreshTokenId` phải là duy nhất trong suốt vòng đời của token.

## Các Value Object

### PasswordCredential

- **Mục đích**: Biểu diễn cặp mật khẩu cũ/mới trong luồng đổi mật khẩu.
- **Thuộc tính**:
  - `currentPassword`: string
  - `newPassword`: string
- **Ràng buộc (Invariants)**:
  - `newPassword` phải đáp ứng chính sách tối thiểu (ví dụ: độ dài) và không trùng lặp với `currentPassword`.

### LoginIdentifier

- **Mục đích**: Chuẩn hóa thông tin `loginId` dùng cho `username` hoặc `phone`.
- **Thuộc tính**:
  - `type`: username | phone
  - `value`: string
- **Ràng buộc (Invariants)**:
  - `value` phải là một giá trị hợp lệ tương ứng với `type` sau khi đã được chuẩn hóa (normalize).
