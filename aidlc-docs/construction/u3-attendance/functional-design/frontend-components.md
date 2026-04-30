# Thiết kế Thành phần Frontend (Frontend Components) - Unit 3 (u3-attendance)

## 1. Cấu trúc Trang (Page Structure)
- `app/attendance/page.tsx`: Màn hình chức năng điểm danh chính của nhân viên.

## 2. Component Hierarchy
- `AttendancePage`: Container component bao bọc giao diện, quản lý state tổng thể (trạng thái session, loading, error).
  - `AttendanceStatusBanner`: Hiển thị thông tin phiên hiện tại (Bạn đang trong ca / Bạn chưa điểm danh).
  - `CheckInOutWidget`: Component điều hướng thao tác. Tùy theo state sẽ hiển thị form Check-in hoặc Check-out.
    - `CameraCapture`: Component chuyên trách việc mở camera, chụp ảnh và hiển thị preview ảnh (áp dụng nén ảnh < 1MB bằng canvas/HTML5).
    - `LocationTracker`: Component ẩn, sử dụng Geolocation API để liên tục cập nhật hoặc lấy tọa độ GPS một lần.
    - `SubmitButton`: Nút thao tác (Check in / Check out).

## 3. Quản lý Trạng thái (State Management)
- **State `currentSession`**: Dữ liệu phiên làm việc đang mở (null nếu không có phiên mở).
- **State `location`**: { latitude, longitude } lấy từ thiết bị.
- **State `photoBlob`**: Ảnh Blob đã được nén từ camera.
- **State `isSubmitting`**: Cờ báo hiệu quá trình xử lý upload và gọi API (để vô hiệu hóa nút submit).

## 4. Tích hợp API (API Integration)
Sử dụng fetch/axios để gọi các endpoint:
- `GET /attendance/status`: Gọi khi khởi tạo component để biết trạng thái phiên.
- `POST /attendance/check-in`: Gửi dưới dạng `multipart/form-data` chứa `{ photo: File, latitude, longitude }`.
- `POST /attendance/check-out`: Gửi dưới dạng `multipart/form-data` chứa `{ photo: File, latitude, longitude }`.

## 5. Xử lý lỗi giao diện (Error Handling UI)
- Nếu người dùng từ chối quyền truy cập Camera/Location: Hiển thị hộp thoại cảnh báo và chặn tính năng gửi, hướng dẫn họ cấp quyền trong trình duyệt.
- Nếu mất kết nối mạng: Báo lỗi "Không có kết nối mạng" bằng Toast Notification, giữ nguyên thông tin ảnh.
