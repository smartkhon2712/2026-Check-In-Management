# Yêu cầu Phi chức năng (NFR Requirements) - U1 Auth

## Phạm vi (NFR Scope)

Tài liệu này xác định các yêu cầu phi chức năng cho module xác thực, bao gồm các hoạt động đăng nhập, vòng đời token và các thao tác liên quan đến mật khẩu.

## Khả năng mở rộng (Scalability Requirements)

- SR-1: Xử lý tối thiểu 200 phiên người dùng (user sessions) hoạt động đồng thời ở quy mô MVP mà không làm giảm hiệu suất dịch vụ xác thực.
- SR-2: Các endpoint đăng nhập (login) và làm mới token (refresh) phải duy trì khả năng mở rộng ngang (horizontal scalability) thông qua thiết kế phi trạng thái (stateless application layer).
- SR-3: Dữ liệu (metadata) về việc thu hồi token/phiên đăng nhập nên hỗ trợ khả năng tích hợp cache phân tán (distributed cache) trong tương lai mà không cần thay đổi giao ước API (API contract).

## Hiệu năng (Performance Requirements)

- PR-1: Thời gian phản hồi phân vị 95 (p95) của API Login <= 500ms dưới mức tải MVP bình thường.
- PR-2: Thời gian phản hồi p95 của API Refresh-token <= 300ms dưới mức tải MVP bình thường.
- PR-3: Thời gian phản hồi p95 của API Change-password <= 600ms do độ trễ của quá trình mã hóa mật khẩu (hashing overhead).
- PR-4: Hệ số chi phí (cost factor) của thuật toán hash mật khẩu phải cân bằng giữa bảo mật và độ trễ (mục tiêu verify 1 mã hash <= 150ms trên môi trường production).

## Độ sẵn sàng (Availability Requirements)

- AR-1: Mục tiêu độ sẵn sàng hàng tháng (availability) cho các endpoint xác thực: 99.5% trong giai đoạn MVP.
- AR-2: Phản hồi lỗi thân thiện (graceful failure) với mã lỗi chuẩn hóa khi các dịch vụ phụ thuộc (database/token store) gặp sự cố.
- AR-3: Không phụ thuộc vào trạng thái session lưu trên RAM của application layer (để tránh lỗi single-instance lock-in).

## Yêu cầu Bảo mật (Security Requirements)

- SEC-1: Bắt buộc phát hành cặp access token và refresh token sau khi đăng nhập thành công.
- SEC-2: Thời gian sống (TTL) của access token phải ngắn hơn TTL của refresh token.
- SEC-3: Mật khẩu phải được lưu trữ và xác minh bằng thuật toán mã hóa một chiều mạnh (bcrypt hoặc tương đương).
- SEC-4: Các phản hồi lỗi xác thực không được phép tiết lộ `username`/`phone` có tồn tại hay không.
- SEC-5: Quá trình làm mới token (refresh token rotation) phải vô hiệu hóa định danh của refresh token cũ.
- SEC-6: Tất cả các endpoint xác thực bắt buộc phải chạy qua HTTPS trên môi trường production.
- SEC-7: Cần áp dụng giới hạn luồng (Rate limiting) cho endpoint login và refresh để giảm thiểu rủi ro tấn công brute-force.
- SEC-8: Ghi log an toàn (Audit-safe logging): tuyệt đối không ghi log mật khẩu hoặc token dưới dạng plain-text.

## Yêu cầu Độ tin cậy (Reliability Requirements)

- RR-1: Các lỗi kiểm tra dữ liệu đầu vào (input validation failures) phải trả về payload lỗi có tính xác định và đã được tài liệu hóa.
- RR-2: Việc kiểm tra token thất bại (validation failures) phải đảm bảo tính lũy đẳng (idempotent) và không gây tác dụng phụ (side-effect safe).
- RR-3: Thao tác đăng xuất (logout) phải an toàn khi gọi nhiều lần với cùng một context token.

## Yêu cầu Khả năng bảo trì (Maintainability Requirements)

- MR-1: Áp dụng phương pháp DTO-first cho tất cả các giao thức API xác thực.
- MR-2: Các quy tắc nghiệp vụ phải được tập trung ở tầng Service/Use-case của dịch vụ Auth (hạn chế tối đa logic ở Controller).
- MR-3: Yêu cầu phải có unit test cho các nhánh quyết định xác thực (thành công/thất bại/hết hạn/rotation).
- MR-4: Quản lý các cấu hình thời gian sống (TTL) và secret của token qua các biến môi trường.

## Yêu cầu Tính khả dụng (Usability Requirements)

- UR-1: Các thông báo lỗi xác thực trên frontend phải dễ hiểu với người dùng và có khả năng định hướng hành động (actionable).
- UR-2: Thông tin đăng nhập không hợp lệ sẽ dùng chung một thông báo lỗi; tuy nhiên lỗi validation form thì phải chỉ rõ trường nào thiếu/sai định dạng.
- UR-3: Luồng đăng nhập nên giữ lại các input của người dùng (ngoại trừ password) khi xảy ra các lỗi có thể khôi phục được.

## Yêu cầu Giám sát (Monitoring and Observability Requirements)

- OBS-1: Theo dõi các bộ đếm (counters) số lượng xác thực thành công/thất bại theo từng endpoint.
- OBS-2: Theo dõi các chỉ số phân vị độ trễ (latency percentile) của luồng login và refresh.
- OBS-3: Cảnh báo khi tỷ lệ lỗi xác thực vượt qua ngưỡng xác định trong một khoảng thời gian nhất định (rolling window).

## Tuân thủ và Xử lý Dữ liệu (Compliance and Data Handling)

- CD-1: Giảm thiểu tối đa việc lưu trữ dữ liệu nhạy cảm trong log và telemetry.
- CD-2: Đảm bảo các token secret không bao giờ bị hardcode và được định kỳ thay đổi theo quy trình vận hành.
- CD-3: Múi giờ chuẩn (Timezone): Toàn bộ thao tác xử lý thời gian (như lưu vết `issuedAt`, `expiry` của token) phải được đồng bộ theo cấu hình chuẩn `Asia/Ho_Chi_Minh` của hệ thống.
