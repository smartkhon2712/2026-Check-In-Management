# Product Overview - Hệ thống chấm công

## 1. Mô tả chung

Hệ thống chấm công giúp quản lý thời gian làm việc của nhân viên thông qua web app, hỗ trợ:

- Nhân viên check in/check out bằng vị trí địa lý
- Lưu bằng chứng hình ảnh
- Admin quản lý nhân sự và dữ liệu chấm công

---

## 2. Nghiệp vụ chính

### I. Nhân viên

#### 1. Đăng nhập

- Sử dụng số điện thoại hoặc username + mật khẩu (chỉ cần nhập 1 trong 2)
- Có chức năng đổi mật khẩu

#### 2. Check in/check out

- Lấy vị trí GPS từ thiết bị
- Lưu:
  - Thời gian check in/check out
  - Tọa độ (lat, long)
  - Ảnh evidence

#### 3. Lịch sử chấm công

- Xem danh sách check in/check out
- Có thể filter theo ngày

---

### II. Admin

#### 1. Quản lý nhân viên

- Tạo/sửa/xóa tài khoản
- Reset mật khẩu

#### 2. Đăng nhập cho admin

- Tạo sẵn tài khoản cho admin đăng nhập bằng username và mật khẩu mặc định

#### 3. Quản lý chấm công

- Xem toàn bộ check in/check out
- Filter theo nhân viên, ngày
- Xem ảnh evidence
- Chỉnh sửa ngày giờ check in/check out

---

## 3. ERD (Entity Relationship Diagram)

### Bảng `users`

- `id` (PK)
- `username` (unique)
- `phone`
- `password`
- `name`
- `role` (`admin` | `employee`)
- `created_at`

### Bảng `attendance`

- `id` (PK)
- `user_id` (FK -> `users.id`)
- `checkin_time`
- `checkout_time`
- `checkin_lat`
- `checkin_lng`
- `checkout_lat`
- `checkout_lng`
- `checkin_image_url`
- `checkout_image_url`
- `created_at`

### Quan hệ

- 1 `user` có nhiều `attendance`

### Seed dữ liệu ban đầu

- Khi khởi tạo database, seed sẵn 1 tài khoản admin mặc định
- Thông tin tối thiểu: `username`, `password` (đã hash), `role = admin`
