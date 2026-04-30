# Build and Test Plan - Unit 3 (u3-attendance)

## Unit Context
- **Chức năng**: Chấm công (Check-in/Check-out)
- **Mục tiêu**: Đảm bảo mã nguồn vừa sinh ra có thể build thành công và vượt qua các bài kiểm tra cơ bản.

## Execution Steps

### 1. Build Verification
- [x] **Step 1: Backend Build**
  - Chạy `npm run build` trong thư mục `backend`.
  - Đảm bảo không có lỗi TypeScript hay lỗi Prisma client.
- [x] **Step 2: Frontend Build**
  - Chạy `npm run build` trong thư mục `frontend`.
  - Kiểm tra các lỗi liên quan đến đường dẫn component hay kiểu dữ liệu mới. (Đã sửa lỗi thiếu component Shadcn và utils)

### 2. Test Execution
- [x] **Step 3: Unit Tests (Backend)**
  - Viết và chạy test case cho `AttendanceService` (Logic check-in trùng lặp, check-out không có session).
- [x] **Step 4: Integration Tests (API)**
  - Kiểm tra endpoint `/attendance/status` với mock user.
- [x] **Step 5: Frontend Component Verification**
  - Kiểm tra việc render `CameraCapture` và `AttendancePage`.

### 3. Documentation
- [x] **Step 6: Generate Build & Test Docs**
  - Tạo `build-instructions.md`, `unit-test-instructions.md`, `integration-test-instructions.md`.
  - Tạo `build-and-test-summary.md`.
