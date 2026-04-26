# Các Dịch vụ (Services)

## Tổng quan Lớp Dịch vụ (Service Layer Overview)

Lớp dịch vụ tuân theo mô hình điều phối hướng Domain:

- `AuthService`
- `UserManagementService`
- `AttendanceCheckinService`
- `AttendanceCheckoutService`
- `AttendanceHistoryService`
- `AdminAttendanceService`
- `EvidenceStorageService`

## S1. AuthService

- **Trách nhiệm**:
  - Xác thực dựa trên `username`/`phone` và mật khẩu.
  - Phát hành và làm mới cặp token JWT.
  - Đổi mật khẩu và xử lý đăng xuất.
- **Liên kết**:
  - Module Users
  - Provider sinh JWT Token
  - Provider mã hóa mật khẩu (bcrypt)

## S2. UserManagementService

- **Trách nhiệm**:
  - Các thao tác quản lý vòng đời tài khoản bởi Admin (CRUD).
  - Đặt lại (Reset) mật khẩu.
- **Liên kết**:
  - Module Users

## S3. AttendanceCheckinService

- **Trách nhiệm**:
  - Xác thực tính hợp lệ của lệnh check-in.
  - Lưu trữ ảnh bằng chứng qua dịch vụ lưu trữ (Storage).
  - Tạo mới một phiên chấm công (check-in session).
- **Liên kết**:
  - Module Attendance
  - EvidenceStorageService

## S4. AttendanceCheckoutService

- **Trách nhiệm**:
  - Xác thực phiên chấm công hiện tại và dữ liệu checkout đầu vào.
  - Lưu trữ ảnh bằng chứng checkout.
  - Hoàn tất phiên chấm công đang mở.
- **Liên kết**:
  - Module Attendance
  - EvidenceStorageService

## S5. AttendanceHistoryService

- **Trách nhiệm**:
  - Truy vấn lịch sử chấm công cá nhân theo bộ lọc ngày tháng.
- **Liên kết**:
  - Module Attendance

## S6. AdminAttendanceService

- **Trách nhiệm**:
  - Truy vấn toàn bộ dữ liệu chấm công hệ thống theo bộ lọc của Admin.
  - Cập nhật thủ công các mốc thời gian check-in/check-out.
  - Kích hoạt cổng Audit tùy chọn khi cấu hình bật.
- **Liên kết**:
  - Module Admin Attendance
  - Cổng Audit (tùy chọn)

## S7. EvidenceStorageService

- **Trách nhiệm**:
  - Đóng gói các chi tiết triển khai về Local Storage.
  - Cung cấp Interface trừu tượng (không phụ thuộc storage) để thuận lợi chuyển đổi sang S3 sau này.
- **Liên kết**:
  - Lớp triển khai thực tế của Storage Component (Local File System).

## Mẫu Điều phối (Orchestration Patterns)

- Yêu cầu HTTP đi vào Controller -> Gán vào DTO -> Service điều phối logic -> Xuống Persistence/Storage -> Trả về DTO.
- Giao tiếp giữa các Service hoàn toàn theo cơ chế đồng bộ (synchronous) trong phiên bản MVP.
- Không sử dụng Event Bus cho MVP; cổng Audit được thiết kế như một điểm chờ sẵn cho việc mở rộng luồng xử lý sau này.
