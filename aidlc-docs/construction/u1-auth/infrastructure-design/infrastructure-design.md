# Thiết Kế Hạ Tầng (Infrastructure Design) - u1-auth

## Ánh Xạ Dịch Vụ (Service Mapping)

*(Chưa có thông tin cụ thể, sử dụng hạ tầng chung)*

## Nền Tảng Tính Toán (Compute)

- Môi trường chạy Auth API:
  - Môi trường phát triển (Dev): Tiến trình NestJS chạy cục bộ bằng Docker/container hoặc môi trường Node cục bộ.
  - Môi trường sản xuất (Prod): Dịch vụ Backend được triển khai trên AWS EC2 (theo cơ sở chỉ đạo của dự án) cùng với process manager hoặc containerized service.

## Lưu Trữ (Storage)

- Kho lưu trữ dữ liệu chính:
  - Hệ quản trị CSDL: PostgreSQL (Docker cục bộ cho Dev, AWS RDS cho Prod).
  - Tương tác dữ liệu (Data Access Layer): Sử dụng Prisma ORM để quản lý schema và truy vấn dữ liệu theo quyết định kỹ thuật.
- Dữ liệu meta của phiên làm việc/thu hồi token (Token session/revocation metadata):
  - Giai đoạn MVP: Lưu trữ trên bảng PostgreSQL.
  - Tương lai: Tùy chọn chuyển sang Redis để giảm độ trễ khi kiểm tra xoay vòng token.

## Mạng (Networking)

- Điểm truy cập công khai (Public entry):
  - Điểm cuối HTTPS được bộc lộ qua reverse proxy / load balancer.
- Luồng nội bộ (Internal flow):
  - Dịch vụ Auth kết nối với RDS qua đường dẫn mạng nội bộ / danh sách cho phép (allowlist) của security group.

## Kiểm Soát Bảo Mật (Security Controls)

- Bắt buộc dùng TLS cho toàn bộ các điểm cuối auth bên ngoài.
- Các secret JWT và chi phí mã hóa (hash cost) được cấu hình qua biến môi trường hoặc kho lưu trữ secret (secret store).
- Các quy tắc tường lửa/security group giới hạn chỉ cho phép dịch vụ backend truy cập vào cơ sở dữ liệu.
- Áp dụng chính sách giới hạn lưu lượng (Throttling policy) trên các tuyến đăng nhập và làm mới token (login/refresh).

## Khả Năng Quan Sát (Observability)

- Nhật ký ứng dụng (Application logs):
  - Log có cấu trúc, che khuất (redaction) đối với thông tin xác thực/token.
- Chỉ số (Metrics):
  - Số lượng đăng nhập thành công/thất bại, số lượng làm mới thất bại, độ trễ p95 cho mỗi điểm cuối.
- Cảnh báo (Alerts):
  - Vượt ngưỡng tỷ lệ lỗi xác thực.
  - Độ trễ kéo dài bất thường đối với đăng nhập/làm mới token.

## Chiến Lược Môi Trường (Environment Strategy)

- Môi trường phát triển (Dev):
  - Cơ sở dữ liệu cục bộ + runtime backend cục bộ.
  - Quản lý secret đơn giản qua file env cục bộ.
- Môi trường Staging/Prod:
  - Backend EC2, RDS PostgreSQL, môi trường bảo mật/tiêm secret.
  - Kích hoạt HTTPS và hệ thống logging/monitoring chuẩn sản xuất.

## Lưu Ý Về Hạ Tầng Dùng Chung (Shared Infrastructure Considerations)

- Đơn vị Auth sử dụng lại runtime backend, cụm cơ sở dữ liệu và ngăn xếp giám sát dùng chung.
- Không yêu cầu hạ tầng queue/cache chuyên dụng cho giai đoạn MVP.
