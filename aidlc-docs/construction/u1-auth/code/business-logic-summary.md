# Tóm tắt Logic Nghiệp vụ (Business Logic Summary) - u1-auth

Đã triển khai:

- Các luồng công việc của `AuthService`: đăng nhập (login), đổi mật khẩu (changePassword), làm mới token (refreshToken), đăng xuất (logout).
- Xử lý mật khẩu qua `PasswordService`: băm mật khẩu (hashing), xác minh (verification), kiểm tra chính sách an toàn.
- Cấp phát token qua `TokenService`: tạo cặp token (access + refresh) và phân tích refresh token (parsing).
- Giao ước kho lưu trữ phiên làm mới (Refresh session repository contract) và triển khai tích hợp CSDL qua Prisma ORM.

Độ bao phủ theo User Story:

- E1-S1: Đăng nhập bằng tên đăng nhập (username)
- E1-S2: Đăng nhập bằng số điện thoại (phone)
- E1-E1: Hiển thị lỗi xác thực (validation errors)
- E1-S3: Đổi mật khẩu + quản lý vòng đời token
