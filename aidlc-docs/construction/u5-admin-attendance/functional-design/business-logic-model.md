# Mô hình Logic Nghiệp vụ (Business Logic Model) - Unit 5 (u5-admin-attendance)

## 1. Luồng Xem Danh sách Chấm công (Admin List All Attendance)

**Covers**: A2-S1, A2-S2

1. Admin gửi `GET /admin/attendance` kèm query params tùy chọn (`employeeId`, `startDate`, `endDate`, `page`, `limit`).
2. `AdminGuard` kiểm tra JWT token + role `ADMIN`. Từ chối 403 nếu không phải Admin.
3. Validate query params qua `AdminGetAttendanceQueryDto`:
   - Nếu `startDate > endDate` → trả 400 Bad Request.
   - Nếu `page < 1` hoặc `limit > 100` → trả 400 Bad Request.
4. Xây dựng điều kiện truy vấn (Prisma `where`):
   - `employeeId` được cung cấp → thêm `userId: employeeId`.
   - `startDate` được cung cấp → `date >= startOfDay(startDate)`.
   - `endDate` được cung cấp → `date <= endOfDay(endDate)`.
   - Không có điều kiện `userId` mặc định — Admin xem tất cả nhân viên.
5. Thực hiện truy vấn phân trang:
   - `orderBy: { date: 'desc' }` (mới nhất trước).
   - `include`: `user` (id, username, full_name, employee_id), `checkInRecord`, `checkOutRecord`.
   - `skip = (page - 1) * limit`, `take = limit`.
   - Đồng thời `count()` tổng số.
6. Map kết quả sang `AdminAttendanceItemDto[]`.
7. Trả về `AdminAttendanceListResponseDto`.

## 2. Luồng Xem Ảnh Bằng chứng (Admin View Evidence Photo)

**Covers**: A2-S3

1. Admin truy cập chi tiết phiên (hoặc click ảnh trong danh sách).
2. `photoUrl` đã có sẵn trong `checkInRecord.photoUrl` / `checkOutRecord.photoUrl`.
3. Frontend nhận `photoUrl` từ API response và hiển thị trong modal/lightbox.
4. Nếu `photoUrl` là `null`: hiển thị placeholder "Không có ảnh bằng chứng".
5. **Không cần endpoint riêng** — URL ảnh S3 trả thẳng trong `AdminAttendanceItemDto`.

## 3. Luồng Chỉnh sửa Giờ Chấm công (Admin Edit Timestamps)

**Covers**: A2-S4, A2-E1

1. Admin gửi `PATCH /admin/attendance/:sessionId` với body `{ checkinTime?, checkoutTime? }`.
2. `AdminGuard` kiểm tra quyền Admin.
3. Validate `sessionId`:
   - Tra cứu session bằng `sessionId` → nếu không tồn tại, trả 404 Not Found.
4. Validate body (A2-E1):
   - Nếu `checkinTime` được cung cấp → phải là DateTime hợp lệ (ISO 8601).
   - Nếu `checkoutTime` được cung cấp → phải là DateTime hợp lệ (ISO 8601).
   - **Constraint**: Nếu cả hai được cung cấp → `checkinTime < checkoutTime` → nếu vi phạm, trả 400 với `code: INVALID_RANGE`.
   - **Constraint kết hợp**: Nếu chỉ cập nhật một bên → kiểm tra cùng với giá trị hiện có của bên kia để đảm bảo `checkin < checkout`.
   - Nếu session `OPEN` (chưa có checkOut record) → không cho phép cập nhật `checkoutTime` → trả 400 với `code: SESSION_NOT_CLOSED`.
5. Thực hiện cập nhật (Prisma transaction):
   - Nếu `checkinTime` thay đổi → `update` `checkInRecord.timestamp`.
   - Nếu `checkoutTime` thay đổi → `update` `checkOutRecord.timestamp`.
6. **Audit Hook**: Gọi `AuditPort.log(event)` nếu port được inject (mặc định là no-op NullAuditAdapter — Future-ready cho A3-S1).
7. Trả về `AdminAttendanceUpdateResponseDto`.

## 4. Các trường hợp đặc biệt (Edge Cases)

- **Empty State (A2-S1 + không có dữ liệu)**: Trả `{ data: [], total: 0, page: 1, limit: 20, totalPages: 0 }` với HTTP 200.
- **Session OPEN khi lọc**: Session trạng thái `OPEN` vẫn hiển thị trong danh sách, `checkOut = null`.
- **employeeId không tồn tại**: Trả về danh sách rỗng (không cần 404 — đây là filter, không phải lookup trực tiếp).
- **Cập nhật không thay đổi giá trị nào**: Body trống hoặc giá trị giống hệt → trả 400 với `code: NO_CHANGE_PROVIDED`.
- **Cập nhật khi checkinTime > thời điểm hiện tại**: Cho phép — Admin có quyền sửa lịch sử (không block future timestamps).
