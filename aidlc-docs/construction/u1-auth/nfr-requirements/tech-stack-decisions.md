# Quyết định Ngăn xếp Công nghệ (Tech Stack Decisions) - U1 Auth

## Tóm tắt Quyết định (Decision Summary)

### TS-1: Framework Xác thực và Runtime

- **Quyết định**: Sử dụng kiến trúc module của NestJS cho domain xác thực.
- **Lý do**: Đảm bảo tính nhất quán với stack backend đã được phê duyệt và phân tách rõ ràng giữa controllers/services/guards.

### TS-2: Chiến lược Token

- **Quyết định**: Sử dụng mô hình JWT access token + refresh token rotation.
- **Lý do**: Đây là yêu cầu bắt buộc theo tài liệu Requirements và thiết kế chức năng đã được phê duyệt.

### TS-3: Mã hóa Mật khẩu (Password Hashing)

- **Quyết định**: Sử dụng `bcrypt` để mã hóa và xác minh mật khẩu.
- **Lý do**: Đây là thư viện phổ biến, độ trưởng thành cao và hoàn toàn phù hợp với các giả định của stack công nghệ hiện tại.

### TS-4: Validation và API Contract

- **Quyết định**: Sử dụng `class-validator` + DTO để ràng buộc dữ liệu đầu vào cho các yêu cầu xác thực.
- **Lý do**: Đảm bảo giao ước API có tính xác định (deterministic) và cải thiện khả năng bảo trì.

### TS-5: Truy cập Dữ liệu (Persistence Access)

- **Quyết định**: Dùng pattern repository/data-access thông qua Prisma ORM để tra cứu user và cập nhật thông tin xác thực.
- **Lý do**: Phù hợp với ORM đã chọn và giữ cho logic auth ở tầng service không bị phụ thuộc chặt vào công nghệ lưu trữ.

### TS-6: Dữ liệu Thu hồi và Xoay vòng Token (Revocation and Rotation Metadata)

- **Quyết định**: Quản lý vòng đời của refresh token identifier thông qua bảng session (hoặc kho lưu trữ tương đương) lưu dưới database.
- **Lý do**: Cho phép xoay vòng/vô hiệu hóa token an toàn và hỗ trợ mở rộng ngang (horizontal scaling) trong tương lai.

### TS-7: Giới hạn tần suất (Rate Limiting)

- **Quyết định**: Áp dụng giới hạn tần suất (throttling) ở cấp độ endpoint đối với các route login và refresh.
- **Lý do**: Giảm thiểu các hành vi tấn công brute-force và retry lạm dụng từ client.

### TS-8: Client Xác thực ở Frontend

- **Quyết định**: Sử dụng API client ở frontend (`Axios`) kết hợp cơ chế token refresh interceptor.
- **Lý do**: Tập trung hóa việc xử lý lỗi xác thực và luồng tự động làm mới token.

### TS-9: Quản lý Cấu hình (Configuration Management)

- **Quyết định**: Các giá trị token secrets, TTLs, và hệ số chi phí hash (cost factors) được cấu hình qua biến môi trường (environment variables).
- **Lý do**: Giữ các giá trị bảo mật nhạy cảm nằm ngoài mã nguồn và hỗ trợ việc tinh chỉnh cấu hình theo từng môi trường.

### TS-10: Ghi log và Giám sát (Logging and Observability)

- **Quyết định**: Áp dụng Structured logging kết hợp với cơ chế ẩn thông tin (redaction) đối với các trường nhạy cảm.
- **Lý do**: Hỗ trợ chuẩn đoán sự cố mà không làm rò rỉ token hoặc thông tin xác thực.

## Các quyết định hoãn lại / Tùy chọn (Deferred/Optional Decisions)

- **O1**: Tích hợp với External identity provider (VD: Google/Facebook Login) -> Đã hoãn lại (deferred).
- **O2**: Sử dụng bộ đệm phân tán chuyên dụng (Redis) để tăng tốc xử lý token/session -> Tùy chọn (optional) đối với quy mô MVP.
- **O3**: Hỗ trợ xác thực đa yếu tố (MFA) -> Cải tiến trong tương lai (future enhancement).
