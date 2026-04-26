# Các Mẫu Thiết kế NFR (NFR Design Patterns) - U1 Auth

## Tóm tắt Lựa chọn Pattern (Pattern Selection Summary)

### P1: Mẫu Dịch vụ Xác thực Phi trạng thái (Stateless Auth Service Pattern)

- **Mục tiêu**: Hỗ trợ mở rộng ngang (horizontal scalability) và đơn giản hóa chuyển đổi dự phòng (failover).
- **Phạm vi áp dụng**: Các endpoint đăng nhập, làm mới token, đổi mật khẩu và đăng xuất.
- **Ghi chú thiết kế**:
  - Không lưu trữ trạng thái phiên (session) có thể thay đổi trên bộ nhớ (RAM) của application layer.
  - Lưu giữ metadata của token vào kho lưu trữ (database/cache) ở những điểm thật sự cần thiết (như quản lý vòng đời refresh token).

### P2: Mẫu Xoay vòng và Thu hồi Token (Token Rotation and Revocation Pattern)

- **Mục tiêu**: Giảm rủi ro bị tấn công phát lại (replay attack) và đảm bảo kiểm soát chặt chẽ vòng đời của token.
- **Phạm vi áp dụng**: Luồng làm mới token (refresh-token) và đăng xuất.
- **Ghi chú thiết kế**:
  - Các định danh của refresh token chỉ được sử dụng một lần và sau đó xoay vòng (rotated).
  - Định danh của refresh token cũ sẽ bị vô hiệu hóa sau khi đổi mới thành công.

### P3: Mẫu Phản hồi Lỗi An toàn (Secure Failure Response Pattern)

- **Mục tiêu**: Ngăn chặn rò rỉ thông tin về tài khoản (account enumeration).
- **Phạm vi áp dụng**: Các luồng phản hồi lỗi đăng nhập và sai thông tin xác thực.
- **Ghi chú thiết kế**:
  - Chuẩn hóa một thông báo lỗi chung chung duy nhất.
  - Các lý do lỗi nội bộ cụ thể sẽ chỉ được lưu giữ ở phía máy chủ (server-side).

### P4: Mẫu Giới hạn Tần suất Biên (Edge Rate Limiting Pattern)

- **Mục tiêu**: Giảm thiểu nguy cơ tấn công brute-force và lạm dụng API xác thực.
- **Phạm vi áp dụng**: Endpoint `/auth/login` và `/auth/refresh-token`.
- **Ghi chú thiết kế**:
  - Cửa sổ giới hạn (throttling windows) dựa trên địa chỉ IP hoặc/và kết hợp định danh đăng nhập.
  - Các cấu hình mức độ duy trì và chống burst request sẽ được kiểm soát qua biến môi trường.

### P5: Mẫu Cổng Xác thực Dữ liệu (Validation Gateway Pattern)

- **Mục tiêu**: Tăng tính độ tin cậy và dễ bảo trì thông qua kiểm tra DTO.
- **Phạm vi áp dụng**: Tất cả các controller entry point của module xác thực.
- **Ghi chú thiết kế**:
  - Từ chối ngay lập tức các payload không hợp lệ.
  - Đảm bảo một schema trả về thông báo lỗi cố định và dễ đoán.

### P6: Mẫu Giám sát (Observability Pattern - RED-lite)

- **Mục tiêu**: Theo dõi tốc độ yêu cầu (Rate), tỷ lệ lỗi (Error), và thời gian phản hồi (Duration) cho hệ thống xác thực.
- **Phạm vi áp dụng**: Các endpoint xác thực và hoạt động sinh/kiểm tra token.
- **Ghi chú thiết kế**:
  - Theo dõi độ trễ phân vị p95 và tỷ lệ lỗi.
  - Ghi log có cấu trúc nhưng được tự động che (redact) đi các trường thông tin nhạy cảm.

### P7: Mẫu Tách biệt Cấu hình (Config Externalization Pattern)

- **Mục tiêu**: Tạo sự linh hoạt trong quá trình vận hành và giữ gìn an toàn cho secret.
- **Phạm vi áp dụng**: JWT secrets, các chỉ số TTL, hệ số chi phí mã hóa (hash cost), giới hạn tần suất.
- **Ghi chú thiết kế**:
  - Không tồn tại secret được gán cứng (hardcode) trong source code.
  - Thiết lập hồ sơ cấu hình riêng lẻ cho từng môi trường (environment-specific profiles).

### P8: Mẫu Xử lý Lỗi Phụ thuộc Thân thiện (Graceful Dependency Failure Pattern)

- **Mục tiêu**: Duy trì tính khả dụng và độ tin cậy của dịch vụ ngay cả khi hệ thống cơ sở dữ liệu/kho token gặp gián đoạn.
- **Phạm vi áp dụng**: Các luồng đăng nhập, làm mới và thay đổi mật khẩu.
- **Ghi chú thiết kế**:
  - Trả về mã lỗi "service-unavailable" tiêu chuẩn (hoặc auth failure phù hợp).
  - Tránh các tác động một phần (partial side-effects) không mong muốn khi quá trình xoay vòng token thất bại giữa chừng.

### P9: Mẫu Đồng bộ Múi giờ Cốt lõi (Core Timezone Synchronization Pattern)

- **Mục tiêu**: Đảm bảo sự nhất quán xuyên suốt về dữ liệu thời gian cho NFR Compliance (CD-3).
- **Phạm vi áp dụng**: Sinh Token (`issuedAt`, `expiry`), lưu vết Audit Log.
- **Ghi chú thiết kế**:
  - Cấu hình bắt buộc ứng dụng/hệ thống dùng một múi giờ chuẩn mực là `Asia/Ho_Chi_Minh`.
  - Không dựa vào múi giờ mặc định ngẫu nhiên của server thực thi để tránh Timezone drift.

## Bảng theo dõi từ Pattern đến NFR (Pattern-to-NFR Traceability)

- SR-1/SR-2/SR-3 -> P1, P2, P7
- PR-1/PR-2/PR-3/PR-4 -> P1, P4, P5, P6
- AR-1/AR-2/AR-3 -> P1, P8
- SEC-1..SEC-8 -> P2, P3, P4, P7
- RR-1..RR-3 -> P5, P8
- MR-1..MR-4 -> P5, P7
- OBS-1..OBS-3 -> P6
- CD-1..CD-3 -> P6, P7, P9
