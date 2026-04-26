# Phân rã Đơn vị Công việc (Unit of Work)

## Chiến lược Tổ chức Mã nguồn (Greenfield Code Organization Strategy)

- Cấu trúc thư mục gốc:
  - `frontend/`
  - `backend/`
- Mẫu Module Backend:
  - `backend/src/modules/auth`
  - `backend/src/modules/users`
  - `backend/src/modules/attendance` (gồm các sub-services cho checkin/checkout và lịch sử)
  - `backend/src/modules/admin-attendance`
- Mẫu Định tuyến Frontend (Frontend route pattern):
  - `frontend/app/login`
  - `frontend/app/attendance`
  - `frontend/app/admin`

## Các Unit (Units)

### U1 - Xác thực & Nền tảng Phân quyền Admin (Auth + Admin Access Baseline)

- **Trách nhiệm**:
  - Đăng nhập qua username/phone.
  - Vòng đời JWT (access/refresh).
  - Đổi mật khẩu và đăng xuất.
  - Nền tảng phân quyền (Role/permission) để bảo vệ các endpoint.
  - Bootstrap sẵn tài khoản Admin dùng cho các luồng cấp phát phía sau.
- **Module Backend chính**:
  - `auth` module
  - `token` utilities
- **Phạm vi Frontend chính**:
  - Luồng đăng nhập và tạo session trên giao diện.
- **Đầu ra cốt lõi**:
  - Các endpoint xác thực, DTOs, Guards kiểm tra token, Guard dành riêng cho quyền Admin.

### U2 - Quản lý Người dùng (Users Unit)

- **Trách nhiệm**:
  - Admin CRUD tài khoản nhân sự.
  - Admin Reset mật khẩu nhân sự.
  - Yêu cầu bắt buộc phải có U1 hoàn tất (để lấy quyền Guard Admin) mới làm được.
- **Module Backend chính**:
  - `users` module
- **Phạm vi Frontend chính**:
  - Màn hình quản lý người dùng (Dashboard Admin).
- **Đầu ra cốt lõi**:
  - Endpoint về user, DTOs liên quan, logic validations.

### U3 - Thực thi Chấm công (Attendance Checkin/Checkout Unit)

- **Trách nhiệm**:
  - Nhân viên Check-in và Check-out bắt buộc kèm tọa độ GPS và ảnh.
  - Validation tính vẹn toàn của session (không cho checkin đè lên session đang mở).
- **Module Backend chính**:
  - Các service `checkin/checkout`.
  - Tích hợp lớp Storage Adapter (để nhận ảnh).
- **Phạm vi Frontend chính**:
  - Các form thao tác checkin/checkout, cơ chế upload ảnh/chụp hình qua trình duyệt.
- **Đầu ra cốt lõi**:
  - Các Endpoint thao tác chấm công, điểm tích hợp Storage lưu ảnh vật lý.

### U4 - Lịch sử Chấm công (Attendance History Unit)

- **Trách nhiệm**:
  - Nhân viên xem danh sách lịch sử cá nhân và lọc theo ngày.
- **Module Backend chính**:
  - Service query lịch sử (Attendance history query service).
- **Phạm vi Frontend chính**:
  - Màn hình danh sách lịch sử và bộ lọc ngày.
- **Đầu ra cốt lõi**:
  - Endpoint lịch sử cá nhân, các DTO định nghĩa phân trang/bộ lọc.

### U5 - Quản lý Chấm công Hệ thống (Admin Attendance Unit)

- **Trách nhiệm**:
  - Admin xem tổng hợp, lọc, tải ảnh bằng chứng và cập nhật thông tin sai sót.
  - Cung cấp cổng (Hook/Port) cấu hình cho Audit.
- **Module Backend chính**:
  - `admin-attendance` service.
  - Tích hợp cổng Audit tùy chọn.
- **Phạm vi Frontend chính**:
  - Màn hình đối soát chấm công cho Admin.
- **Đầu ra cốt lõi**:
  - Endpoint quản lý chuyên sâu, logic validation tránh việc sửa `checkin > checkout`.

## Ghi chú Validation (Validation Notes)

- 100% các câu chuyện Must/Should đều đã được phân bổ về một Unit chính duy nhất.
- Các tiện ích có tính chia sẻ rộng rãi (Auth Guard, DTO Validation pipes, Storage Abstraction) là các tiện ích dùng chung (shared utilities) chứ không đứng tách thành unit riêng.
