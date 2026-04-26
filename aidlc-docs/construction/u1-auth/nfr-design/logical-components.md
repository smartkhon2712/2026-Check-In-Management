# Các Thành phần Logic (Logical Components) - Thiết kế NFR U1 Auth

## Mô hình Thành phần (Component Model)

### LC1: Bộ điều tiết API biên (API Edge Throttle)

- **Trách nhiệm**:
  - Thực thi các giới hạn tần suất (rate limits) cho các endpoint xác thực.
- **Giao diện (Interfaces)**:
  - Đầu vào: Yêu cầu HTTP gửi đến các route xác thực.
  - Đầu ra: Cho phép request đi qua hoặc trả về lỗi bị giới hạn (throttled).
- **NFR chính đáp ứng**:
  - Bảo mật (SEC-7), Bảo vệ hiệu năng.

### LC2: Lớp xác thực của Auth Controller (Validation Layer)

- **Trách nhiệm**:
  - Ràng buộc cấu trúc bằng DTO và chuẩn hóa request.
- **Giao diện**:
  - Đầu vào: Payload thô (raw) từ request.
  - Đầu ra: Command DTO đã được kiểm tra tính hợp lệ.
- **NFR chính đáp ứng**:
  - Độ tin cậy (RR-1), Tính bảo trì (MR-1).

### LC3: Động cơ Nghiệp vụ Xác thực (Auth Use Case Engine)

- **Trách nhiệm**:
  - Thực thi các luồng xử lý: đăng nhập, đổi mật khẩu, làm mới token, đăng xuất.
  - Áp dụng các quy tắc quyết định về nghiệp vụ và bảo mật.
- **Giao diện**:
  - Đầu vào: Các command đã hợp lệ + identity context.
  - Đầu ra: Cặp token hoặc kết quả thao tác.
- **NFR chính đáp ứng**:
  - Hiệu năng, Bảo mật, Độ tin cậy.

### LC4: Adapter Bảo mật Thông tin xác thực (Credential Security Adapter)

- **Trách nhiệm**:
  - Băm (hash) và xác minh mật khẩu bằng cấu hình hệ số chi phí (cost factors).
- **Giao diện**:
  - `verify(plain, hash)`, `hash(plain)`.
- **NFR chính đáp ứng**:
  - Bảo mật (SEC-3), Hiệu năng (PR-4).

### LC5: Cung cấp Token (Token Provider)

- **Trách nhiệm**:
  - Phát hành và xác minh token JWT theo các thông số cấu hình về TTL và payload (claims).
  - Đồng bộ thời gian tạo (`issuedAt`) và thời gian hết hạn (`expiry`) theo cấu hình múi giờ chuẩn của hệ thống (`Asia/Ho_Chi_Minh`).
- **Giao diện**:
  - `signAccess`, `signRefresh`, `verifyToken`.
- **NFR chính đáp ứng**:
  - Bảo mật (SEC-1, SEC-2), Tính bảo trì (MR-4), Tuân thủ Dữ liệu (CD-3).

### LC6: Lưu trữ Phiên Refresh Token (Refresh Token Session Store)

- **Trách nhiệm**:
  - Lưu giữ các định danh refresh token phục vụ việc kiểm tra xoay vòng (rotation) và thu hồi (revocation).
- **Giao diện**:
  - `createSession`, `rotateSession`, `revokeSession`, `validateSession`.
- **NFR chính đáp ứng**:
  - Khả năng mở rộng (SR-3), Bảo mật (SEC-5), Độ tin cậy (RR-2).

### LC7: Adapter Giám sát Xác thực (Auth Observability Adapter)

- **Trách nhiệm**:
  - Đẩy các số liệu (metrics) xác thực và ghi log có cấu trúc (structured logs).
- **Giao diện**:
  - `recordMetric`, `logEvent` (với dữ liệu đã được che giấu nhạy cảm - redacted).
- **NFR chính đáp ứng**:
  - Giám sát (OBS-1..OBS-3), Tuân thủ (CD-1).

### LC8: Cung cấp Cấu hình (Configuration Provider)

- **Trách nhiệm**:
  - Tập trung quản lý và tải an toàn các secret cũng như thông số chạy (runtime parameters) cho NFR.
- **Giao diện**:
  - `getJwtSecret`, `getTtlConfig`, `getHashCost`, `getThrottlePolicy`, `getTimezoneConfig`.
- **NFR chính đáp ứng**:
  - Tính bảo trì (MR-4), Tuân thủ (CD-2, CD-3).

## Luồng Tương tác định hướng NFR (NFR-centric Interaction Flow)

1. Yêu cầu (Request) -> Kiểm tra giới hạn tại **LC1**.
2. Dữ liệu (Payload) -> Kiểm tra tính hợp lệ tại **LC2**.
3. Thao tác xác thực -> Điều phối tại **LC3**.
4. Các hoạt động xử lý mật khẩu/token thông qua **LC4** + **LC5** + **LC6**.
5. Log và Metrics được phát hành qua **LC7**.
6. Các thông số runtime (múi giờ, TTL, secret) được lấy từ **LC8**.

## Ghi chú Độc lập Triển khai (Deployment-Neutral Notes)

- Các thành phần logic là các ranh giới không phụ thuộc công nghệ; các triển khai cụ thể sẽ được chọn ở các giai đoạn về cơ sở hạ tầng và code.
- Mặc định ở MVP, **LC6** có thể được triển khai bằng bảng (table) trên database, và sau này có thể di chuyển sang Redis/Cache store mà không cần thay đổi giao ước.
