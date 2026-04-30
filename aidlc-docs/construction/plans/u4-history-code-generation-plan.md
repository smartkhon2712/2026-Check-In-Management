# Code Generation Plan - Unit 4 (u4-history)

## Unit Context

- **Chức năng**: Lịch sử Chấm công Cá nhân — nhân viên xem danh sách lịch sử check-in/check-out của mình, lọc theo khoảng ngày, phân trang.
- **Stories**: E2-S1 (Xem danh sách lịch sử), E2-S2 (Lọc theo ngày), E2-E1 (Empty State).
- **Dependencies**:
  - Unit 1 (Auth): `AccessTokenGuard` bảo vệ endpoint.
  - Unit 3 (Attendance): Schema `AttendanceSession` + `AttendanceRecord` — không thay đổi schema.
- **Database Entities**: Tái sử dụng `AttendanceSession`, `AttendanceRecord` — không cần migration mới.
- **Infrastructure**: Tái sử dụng hoàn toàn (EC2 + RDS + Nginx).

## Execution Steps

### Backend (NestJS)

- [x] **Step 1: Tạo GetHistoryQueryDto**
  - Tạo file `backend/src/attendance/dto/get-history-query.dto.ts`.
  - Định nghĩa `GetHistoryQueryDto` với các trường: `startDate?` (ISO date string), `endDate?` (ISO date string), `page?` (number, min 1, default 1), `limit?` (number, min 1, max 100, default 10).
  - Sử dụng decorators: `@IsOptional`, `@IsDateString`, `@IsInt`, `@Min`, `@Max`, `@Type`.

- [x] **Step 2: Thêm method getHistory vào AttendanceService**
  - Sửa `backend/src/attendance/attendance.service.ts`.
  - Thêm method `async getHistory(userId, startDate?, endDate?, page?, limit?)`.
  - Logic: Validate `startDate <= endDate`, xây dựng `where` condition, chạy `Promise.all([findMany, count])` với include `checkInRecord` + `checkOutRecord`, trả về `{ data, total, page, limit, totalPages }`.

- [x] **Step 3: Thêm endpoint GET /attendance/history vào AttendanceController**
  - Sửa `backend/src/attendance/attendance.controller.ts`.
  - Thêm `@Get('history')` với `@Query() query: GetHistoryQueryDto`.
  - Trích xuất `userId` từ `req.authUser.userId`.
  - Gọi `this.attendanceService.getHistory(userId, ...)`.

- [x] **Step 4: Backend Unit Tests**
  - Tạo `backend/tests/attendance/attendance-history.spec.ts`.
  - Test cases:
    - E2-S1: Trả về danh sách lịch sử phân trang khi không có filter.
    - E2-S2: Lọc đúng theo startDate + endDate.
    - E2-E1: Trả về data rỗng và total=0 khi không có lịch sử.
    - Security: userId luôn lấy từ JWT, không thể thay thế bằng query param.
    - Validation: startDate > endDate trả về 400.

### Frontend (Next.js)

- [x] **Step 5: Thêm getHistory vào attendance.service.ts**
  - Sửa `frontend/src/services/attendance.service.ts`.
  - Thêm interface `AttendanceHistoryItem` và `AttendanceHistoryResponse`.
  - Thêm method `getHistory(params: { startDate?, endDate?, page?, limit? })`.

- [x] **Step 6: Tạo component DateRangeFilter**
  - Tạo `frontend/src/components/attendance-history/DateRangeFilter.tsx`.
  - 2 input `type="date"` cho startDate/endDate, nút "Lọc".
  - Validate client-side: startDate <= endDate, hiện thông báo lỗi inline nếu không hợp lệ.

- [x] **Step 7: Tạo component AttendanceHistoryItem**
  - Tạo `frontend/src/components/attendance-history/AttendanceHistoryItem.tsx`.
  - Hiển thị 1 dòng: Ngày (DD/MM/YYYY), giờ Check-in (HH:mm), giờ Check-out (HH:mm hoặc "—"), Badge trạng thái.
  - `data-testid="attendance-history-item-{sessionId}"`.

- [x] **Step 8: Tạo trang Lịch sử Chấm công**
  - Tạo `frontend/src/app/(dashboard)/attendance/history/page.tsx`.
  - State: sessions, loading, error, currentPage, totalPages, startDate, endDate.
  - useEffect: gọi `attendanceService.getHistory()` khi page/filter thay đổi.
  - Render: DateRangeFilter + AttendanceHistoryList + PaginationControls.
  - Empty state: hiện thông báo "Không có dữ liệu chấm công".

- [x] **Step 9: Cập nhật Sidebar Navigation**
  - Sửa `frontend/src/components/layout/SidebarLayout.tsx`.
  - Thêm link "Lịch sử" (hoặc "History") trỏ đến `/attendance/history` trong menu nhân viên.

- [x] **Step 10: Frontend Tests**
  - Tạo `frontend/tests/attendance/attendance-history.test.tsx`.
  - Test E2-S1: Danh sách lịch sử render đúng.
  - Test E2-S2: Filter ngày gửi đúng params.
  - Test E2-E1: Empty state hiển thị khi data rỗng.
  - Test phân trang: Nút Trước/Sau hoạt động.

### Documentation & Wrap-up

- [x] **Step 11: Documentation**
  - Tạo `aidlc-docs/construction/u4-history/code/summary.md` mô tả các file đã tạo/sửa.
