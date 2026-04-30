# Code Generation Plan - Unit 3 (u3-attendance)

## Unit Context
- **Chức năng**: Quản lý chấm công (Check-in/Check-out) có tích hợp tọa độ GPS và upload ảnh bằng chứng.
- **Dependencies**: Phụ thuộc vào module `Auth` (Unit 1) để lấy thông tin nhân viên qua JWT.
- **Database Entities**: `AttendanceSession`, `AttendanceRecord`.
- **Hạ tầng (Infrastructure)**: EC2 (Compute), RDS PostgreSQL (DB), S3 (Storage - Public Read Bucket). Môi trường Dev lưu local storage.

## Execution Steps

### Backend (NestJS)
- [x] **Step 1: Database Schema Generation**
  - Cập nhật `backend/prisma/schema.prisma`: Thêm model `AttendanceSession` và `AttendanceRecord`.
  - Chạy Prisma generate & migrate.
- [x] **Step 2: Cấu hình Storage Service**
  - Viết `backend/src/common/services/storage.service.ts`: Xử lý logic tải ảnh lên AWS S3 (nếu có AWS keys) hoặc Local disk fallback.
- [x] **Step 3: Business Logic & API Layer Generation (AttendanceModule)**
  - Tạo `backend/src/attendance/attendance.module.ts`.
  - Viết `backend/src/attendance/attendance.service.ts`: Cài đặt logic Check-in (chặn session trùng lặp), Check-out (đóng session), Lấy trạng thái hiện tại.
  - Viết `backend/src/attendance/attendance.controller.ts`: Định nghĩa các endpoints POST `/check-in`, POST `/check-out`, GET `/status`. Có sử dụng `@UseGuards(AuthGuard)` và tích hợp `FileInterceptor` (multer) để nhận ảnh.
- [x] **Step 4: Backend Summary & Validation**
  - Kiểm tra các liên kết module (đưa `AttendanceModule` vào `AppModule`).

### Frontend (Next.js)
- [x] **Step 5: Giao diện và Các Component Hỗ trợ**
  - Viết component `frontend/src/components/attendance/CameraCapture.tsx`: Chụp ảnh từ camera bằng WebRTC/Canvas và nén ảnh xuống Blob < 1MB.
  - Viết logic Geolocation (có thể là một custom hook `useLocation` trong `frontend/src/hooks/`).
- [x] **Step 6: Tích hợp API (Axios/Services)**
  - Viết `frontend/src/services/attendance.service.ts`: Định nghĩa các hàm gọi axios `checkIn(formData)`, `checkOut(formData)`, `getStatus()`.
- [x] **Step 7: Màn hình Chấm công Chính**
  - Tạo trang `frontend/src/app/(dashboard)/attendance/page.tsx`: Ghép nối các component chụp ảnh, vị trí, hiển thị trạng thái và xử lý gửi dữ liệu qua API. Bổ sung `data-testid` để hỗ trợ automation test.
- [x] **Step 8: Frontend Summary & Validation**
  - Cập nhật Sidebar/Navigation để nhân viên có thể bấm vào trang "Chấm công".

### Documentation & Wrap-up
- [x] **Step 9: Documentation Generation**
  - Cập nhật README hoặc tạo file docs `aidlc-docs/construction/u3-attendance/code/summary.md` mô tả các luồng đã sinh.
