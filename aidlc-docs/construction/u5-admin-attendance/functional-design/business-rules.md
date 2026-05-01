# Quy tắc Nghiệp vụ (Business Rules) - Unit 5 (u5-admin-attendance)

## 1. Quyền truy cập (Access Control)

- **BR-U5-01**: Chỉ người dùng có role `ADMIN` mới được truy cập tất cả endpoint của module này. Bảo vệ bởi `AdminGuard` (kiểm tra JWT + role).
- **BR-U5-02**: `userId` của Admin không được dùng làm điều kiện lọc mặc định. Admin xem được toàn bộ nhân viên.
- **BR-U5-03**: Endpoint `GET /admin/attendance` và `PATCH /admin/attendance/:sessionId` đều yêu cầu JWT Access Token hợp lệ.

## 2. Quy tắc Lọc Danh sách (List Filter Rules)

- **BR-U5-04**: `employeeId`, `startDate`, `endDate` đều là tùy chọn. Nếu không có → trả toàn bộ dữ liệu (phân trang).
- **BR-U5-05**: Nếu `startDate > endDate` → trả 400 Bad Request.
- **BR-U5-06**: Định dạng `startDate`, `endDate`: `YYYY-MM-DD`.
- **BR-U5-07**: `startDate` lọc `date >= startOfDay(startDate)` (00:00:00 UTC ngày đó).
- **BR-U5-08**: `endDate` lọc `date <= endOfDay(endDate)` (23:59:59 UTC ngày đó).
- **BR-U5-09**: Kết quả sắp xếp theo `date` giảm dần (mới nhất trước).

## 3. Quy tắc Phân trang (Pagination Rules)

- **BR-U5-10**: Giá trị mặc định: `page = 1`, `limit = 20` (Admin cần xem nhiều hơn Employee).
- **BR-U5-11**: Giới hạn tối đa `limit = 100`.
- **BR-U5-12**: `page` phải là số nguyên dương (>= 1). Nếu không → trả 400.
- **BR-U5-13**: Response phải bao gồm metadata: `{ total, page, limit, totalPages }`.

## 4. Quy tắc Cập nhật Giờ (Timestamp Update Rules)

- **BR-U5-14**: Admin chỉ được cập nhật `checkinTime` hoặc `checkoutTime` (hoặc cả hai) — không được xóa hoặc tạo bản ghi.
- **BR-U5-15**: Giá trị `checkinTime` và `checkoutTime` phải là chuỗi DateTime ISO 8601 hợp lệ.
- **BR-U5-16**: **Constraint chính**: `checkinTime < checkoutTime` bắt buộc. Vi phạm → 400 `INVALID_RANGE`.
- **BR-U5-17**: Nếu chỉ cập nhật `checkinTime` → kiểm tra với `checkoutTime` hiện tại: `new checkinTime < existing checkoutTime`.
- **BR-U5-18**: Nếu chỉ cập nhật `checkoutTime` → kiểm tra với `checkinTime` hiện tại: `existing checkinTime < new checkoutTime`.
- **BR-U5-19**: Không được cập nhật `checkoutTime` nếu session đang `OPEN` (chưa có `checkOutRecord`) → 400 `SESSION_NOT_CLOSED`.
- **BR-U5-20**: Body rỗng hoặc không có trường nào thay đổi → 400 `NO_CHANGE_PROVIDED`.
- **BR-U5-21**: Session không tồn tại theo `sessionId` → 404 Not Found.

## 5. Quy tắc Toàn vẹn Dữ liệu (Data Integrity)

- **BR-U5-22**: Cập nhật timestamp thực hiện trong Prisma transaction — nếu một bước thất bại, rollback toàn bộ.
- **BR-U5-23**: Chỉ cập nhật trường `timestamp` của `AttendanceRecord` — không thay đổi `latitude`, `longitude`, `photoUrl`, hoặc `type`.
- **BR-U5-24**: **Audit Hook**: Sau mỗi lần cập nhật thành công, gọi `AuditPort.log()` với thông tin `{ adminId, sessionId, changes, timestamp }`. `NullAuditAdapter` là implementantion mặc định (no-op) để Future-ready cho Epic 6.

## 6. Quy tắc Hiển thị (Display Rules)

- **BR-U5-25**: Session `OPEN` (chưa checkout) vẫn hiển thị trong danh sách Admin, với `checkOut = null`.
- **BR-U5-26**: Trường `employee` phải bao gồm `id`, `username`, `fullName`, `employeeId`.
- **BR-U5-27**: `photoUrl = null` trong response cho phép Frontend hiển thị placeholder.
