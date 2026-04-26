# Quy tắc Nghiệp vụ (Business Rules) - U1 Auth

## BR-1: Quy tắc Định danh Đăng nhập (Login Identifier Rule)

- `loginId` có thể là `username` hoặc số điện thoại (`phone`).
- Hệ thống phải chuẩn hóa đầu vào trước khi tiến hành truy vấn cơ sở dữ liệu.

## BR-2: Quy tắc Xác minh Thông tin xác thực (Credential Validation Rule)

- Mật khẩu phải được so sánh bằng hàm verify hash (bcrypt).
- Không bao giờ được so sánh plain-text với lưu trữ plain-text.

## BR-3: Quy tắc An toàn Thông báo Lỗi (Error Message Safety Rule)

- Thông báo lỗi xác thực không được tiết lộ việc `username`/`phone` có tồn tại trong hệ thống hay không.
- Sử dụng chung một thông báo lỗi khi sai thông tin đăng nhập (ví dụ: "Tài khoản hoặc mật khẩu không chính xác").

## BR-4: Quy tắc Phát hành Token (Token Issuance Rule)

- Đăng nhập thành công phải trả về cả access token và refresh token.
- Thời gian sống (TTL) của access token phải ngắn hơn TTL của refresh token.

## BR-5: Quy tắc Đổi mật khẩu (Password Change Rule)

- `currentPassword` phải đúng thì mới được phép đổi mật khẩu.
- `newPassword` phải đạt chính sách tối thiểu (độ dài cơ bản + độ phức tạp nếu có).
- `newPassword` không được trùng với `currentPassword`.

## BR-6: Quy tắc Refresh Token (Refresh Token Rule)

- Refresh token đã hết hạn hoặc không hợp lệ phải bị từ chối.
- Khi cấp mới (Token rotation), phải cấp cặp token mới và vô hiệu hóa token cũ.

## BR-7: Quy tắc Đăng xuất (Logout Rule)

- Việc đăng xuất phải vô hiệu hóa refresh token hiện tại.
- Access token còn hạn sẽ được phép hết hạn tự nhiên theo thời gian sống (TTL) của nó.

## BR-8: Quy tắc Truyền Vai trò (Role Propagation Rule)

- Payload của token phải chứa thông tin vai trò (`role`) để phục vụ việc phân quyền (authorization) ở các luồng xử lý phía sau.

## BR-9: Quy tắc Khởi tạo Dữ liệu (Seed Data Rule)

- Hệ thống phải tự động tạo một tài khoản Admin mặc định khi khởi tạo cơ sở dữ liệu lần đầu tiên để đảm bảo có "Admin Access Baseline".
