# Kiến Trúc Triển Khai (Deployment Architecture) - u1-auth

## Sơ Đồ Môi Trường Chạy (Runtime Topology)

1. Client (Web frontend)

- Gọi các điểm cuối auth thông qua HTTPS.

2. Cạnh/Cổng vào (Edge/Ingress)

- Reverse proxy hoặc load balancer định tuyến lưu lượng /auth/\* tới dịch vụ backend.
- Đảm nhận việc kết thúc TLS (TLS termination) và tùy chọn giới hạn tốc độ tại biên (edge rate limits).

3. Dịch Vụ Auth Backend

- Module auth NestJS nằm trong runtime của ứng dụng backend.
- Thực thi các luồng công việc đăng nhập/đổi mật khẩu/làm mới/đăng xuất (login/change-password/refresh/logout).

4. Lớp Dữ Liệu (Data Layer)

- Cơ sở dữ liệu PostgreSQL (kết nối qua Prisma ORM) để lưu trữ siêu dữ liệu (metadata) của thông tin xác thực người dùng và trạng thái phiên làm mới (refresh-session).
- Sử dụng RDS trên môi trường sản xuất (Prod), PostgreSQL Docker cục bộ trên môi trường phát triển (Dev).

5. Lớp Quan Sát (Observability Layer)

- Tập trung hóa hệ thống log và các bộ xuất chỉ số (metric exporters).
- Cảnh báo dựa trên tỷ lệ lỗi và sự sai lệch SLO của độ trễ (latency SLO drift).

## Sự Đồng Bộ Chuỗi Triển Khai (Deployment Pipeline Alignment)

- Build artifact cho backend -> triển khai tới runtime mục tiêu -> chạy các kiểm tra khói (smoke checks) sau khi triển khai cho các điểm cuối auth.
- Các kiểm tra khói bắt buộc:
  - Luồng đăng nhập thành công + thất bại.
  - Luồng xoay vòng refresh token.
  - Luồng đổi mật khẩu.

## Lưu Ý Về Khả Năng Sẵn Sàng & Khôi Phục (Availability and Resilience Notes)

- Runtime auth phi trạng thái (stateless) cho phép mở rộng quy mô theo chiều ngang (horizontal scale-out).
- Sự cố ở các phụ thuộc cơ sở dữ liệu sẽ trả về các phản hồi lỗi được kiểm soát (không rò rỉ thông tin nhạy cảm).
- Quá trình xoay vòng refresh token phải đảm bảo tính nguyên tử (atomic) tại ranh giới lưu trữ để tránh các vấn đề điều kiện tương tranh (race issues) đối với token.

## Lưu Ý Về Ranh Giới Bảo Mật (Security Boundary Notes)

- Cổng cơ sở dữ liệu không được bộc lộ công khai.
- Các secret auth được xoay vòng theo quy trình vận hành và được tiêm (injected) vào lúc chạy (runtime).
- Không ghi log token hay thông tin xác thực ở dạng văn bản thuần túy (plaintext).

## Định Hướng Phát Triển Tương Lai (Future Evolution Path)

- Thêm bộ nhớ cache phiên làm việc bằng Redis nếu lưu lượng truy cập auth phát triển vượt qua mục tiêu MVP.
- Chuyển sang sử dụng nhóm tự động mở rộng (autoscaling group) hoặc bộ điều phối container (container orchestration) khi mức độ trưởng thành của triển khai tăng lên.
