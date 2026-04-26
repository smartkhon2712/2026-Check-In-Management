# Sự phụ thuộc giữa các Đơn vị Công việc (Unit of Work Dependency)

## Ma trận Phụ thuộc (Dependency Matrix)

Chú giải:
- D = Có phụ thuộc (Depends on)
- - = Không có phụ thuộc trực tiếp (No direct dependency)

| Đơn vị (Unit)            | U1 Auth + Admin Baseline | U2 Users | U3 Checkin/Checkout | U4 History | U5 Admin Attendance |
| ------------------------ | ------------------------ | -------- | ------------------- | ---------- | ------------------- |
| U1 Auth + Admin Baseline | -                        | -        | -                   | -          | -                   |
| U2 Users                 | D                        | -        | -                   | -          | -                   |
| U3 Checkin/Checkout      | D                        | D        | -                   | -          | -                   |
| U4 History               | D                        | -        | D                   | -          | -                   |
| U5 Admin Attendance      | D                        | D        | D                   | D          | -                   |

## Trình tự Build và Triển khai (Build and Implementation Order)

1. **U1 Auth + Admin Baseline**: (Xây dựng nền tảng định danh, phân quyền role, và tài khoản Admin mặc định/bootstrap).
2. **U2 Users**: (Phụ thuộc vào cơ chế phân quyền Admin từ U1 để vận hành luồng tạo/sửa/xóa tài khoản).
3. **U3 Checkin/Checkout**: (Phụ thuộc vào U1 để lấy ngữ cảnh người dùng và U2 để người dùng tồn tại).
4. **U4 History**: (Phụ thuộc trực tiếp vào dữ liệu phiên chấm công của U3).
5. **U5 Admin Attendance**: (Phụ thuộc vào toàn bộ logic của hệ thống trước đó để Admin tiến hành quản lý).

## Giao ước Tích hợp (Integration Contracts)

- Giao ước Auth và Kiểm soát truy cập của Admin (Admin Access Control) phải hoàn thiện trước để làm khiên bảo vệ (Guard) cho các API Unit sau.
- Schema Database lưu trữ thông tin Chấm công (Attendance persistence schema) được chia sẻ chung giữa U3, U4 và U5.
- Giao ước `StorageService` do U3 trực tiếp sử dụng (upload) và được U5 tiêu thụ gián tiếp (xem ảnh tham chiếu).

## Điểm nóng Rủi ro (Risk Hotspots)

- Tính nhất quán của Token Guard xuyên suốt các API được bảo vệ.
- Tính nhất quán của Múi giờ (Timezone - `Asia/Ho_Chi_Minh`) ở các bộ lọc ngày và validation thông tin cập nhật.
- Đảm bảo tính toàn vẹn dữ liệu (Session state integrity) khi nhân viên có nhiều luồng checkin/checkout cùng một ngày.
