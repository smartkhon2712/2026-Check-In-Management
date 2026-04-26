# Tóm tắt Tầng API (API Layer Summary) - u1-auth

Các điểm cuối (endpoints / controller methods) đã triển khai:

- POST /auth/login
- POST /auth/change-password
- POST /auth/refresh-token
- POST /auth/logout

Các mối quan tâm (concerns) về API đã triển khai:

- Ánh xạ lỗi có tính xác định (Deterministic error mapping)
- Phản hồi lỗi xác thực chung chung (Generic auth failure response - tránh dò rỉ tài khoản / non-enumeration)
- Cấu hình giới hạn tần suất cơ bản (Basic rate limiter hooks) cho đăng nhập và làm mới token
- Giao ước yêu cầu/phản hồi định hướng theo DTO (DTO-oriented request/response contracts)
