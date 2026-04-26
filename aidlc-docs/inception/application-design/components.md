# Các Component trong hệ thống (Components)

## Danh mục Component (Component Catalog)

### C1. Frontend Web App (Next.js)

- **Mục đích**: Cung cấp giao diện tương tác cho Nhân viên (Employee) và Quản trị viên (Admin).
- **Trách nhiệm**:
  - UI luồng Xác thực (Authentication).
  - UI Chấm công (Checkin/checkout) kết hợp GPS và chụp ảnh.
  - UI Lịch sử chấm công và bộ lọc.
  - UI Quản lý nhân viên và Quản lý chấm công toàn hệ thống dành cho Admin.
- **Giao diện kết nối**:
  - Gọi Backend REST APIs qua lớp API Client.
  - Sử dụng Route Guards để bảo vệ các trang theo Role.

### C2. Lớp API Gateway (NestJS Controllers)

- **Mục đích**: Cung cấp các HTTP endpoint cho Auth, Users, Attendance, Admin Attendance.
- **Trách nhiệm**:
  - Định tuyến các endpoint (Endpoint routing).
  - Kiểm tra hợp lệ dữ liệu đầu vào (Request validation binding DTO).
  - Định dạng kết quả trả về (Response shaping).
- **Giao diện kết nối**:
  - Nhận yêu cầu HTTP từ Frontend.
  - Ủy quyền xử lý cho lớp Application Services.

### C3. Module Auth

- **Mục đích**: Quản lý đăng nhập, vòng đời token, và đổi mật khẩu.
- **Trách nhiệm**:
  - Xác thực người dùng (username/phone + password).
  - Phát hành Access token và Refresh token.
  - Xoay vòng Refresh token và xử lý đăng xuất.
- **Giao diện kết nối**:
  - Phụ thuộc vào module Users và các tiện ích JWT.

### C4. Module Quản lý Người dùng (Users Module)

- **Mục đích**: Quản lý thực thể người dùng và thao tác CRUD tài khoản cho Admin.
- **Trách nhiệm**:
  - CRUD tài khoản người dùng.
  - Reset mật khẩu bởi Admin.
  - Cung cấp dữ liệu để Auth tra cứu.
- **Giao diện kết nối**:
  - Mở các phương thức quản lý user cho Services/Controllers.
  - Gọi component Persistence.

### C5. Module Chấm công (Attendance Module)

- **Mục đích**: Quản lý lịch sử và các phiên checkin/checkout của nhân viên.
- **Trách nhiệm**:
  - Tạo bản ghi checkin kèm ảnh bằng chứng và GPS.
  - Hoàn tất phiên chấm công hiện tại qua lệnh checkout.
  - Truy vấn lịch sử cá nhân theo ngày.
  - Ràng buộc và xác thực tính toàn vẹn của phiên (session integrity).
- **Giao diện kết nối**:
  - Dùng abstraction Storage để lưu ảnh bằng chứng.
  - Dùng component Persistence để ghi dữ liệu chấm công.

### C6. Module Quản lý Chấm công (Admin Attendance Module)

- **Mục đích**: Quản lý tổng thể bản ghi chấm công từ góc nhìn Admin.
- **Trách nhiệm**:
  - Truy vấn danh sách chấm công toàn hệ thống kèm bộ lọc.
  - Hiển thị liên kết ảnh bằng chứng.
  - Chỉnh sửa mốc thời gian checkin/checkout khi có sai sót.
- **Giao diện kết nối**:
  - Phụ thuộc vào Repository của Attendance và logic validation tương ứng.

### C7. Component Lưu trữ File (Storage Component)

- **Mục đích**: Trừu tượng hóa việc upload/lưu trữ các file ảnh bằng chứng.
- **Trách nhiệm**:
  - Lưu file ảnh vật lý.
  - Trả về đường dẫn/URL lưu trữ.
  - Cung cấp sẵn con đường nâng cấp từ Local Storage sang Cloud (Object Storage - S3) trong tương lai.
- **Giao diện kết nối**:
  - Được mở ra thành Port (cổng) dưới dạng `StorageService`.

### C8. Component Dữ liệu (Persistence Component - Prisma)

- **Mục đích**: Xử lý việc truy xuất dữ liệu vật lý cho Users và Attendance.
- **Trách nhiệm**:
  - Các lệnh CRUD cho Users.
  - Các lệnh CRUD cho Attendance.
  - Xử lý các câu query phức tạp lọc theo User hoặc theo khoảng thời gian.
- **Giao diện kết nối**:
  - Tương tác thông qua đối tượng Prisma Client.

### C9. Cổng Audit - Sẵn sàng cho tương lai (Audit Port)

- **Mục đích**: Cung cấp điểm mở rộng (extension point) để ghi nhật ký vết (audit trail) (không bắt buộc trong MVP).
- **Trách nhiệm**:
  - Định nghĩa giao ước hàm (contract) dùng để ghi lại các sự kiện chỉnh sửa của Admin.
- **Giao diện kết nối**:
  - Sẽ được module Admin Attendance gọi tới (nếu module audit được triển khai).
