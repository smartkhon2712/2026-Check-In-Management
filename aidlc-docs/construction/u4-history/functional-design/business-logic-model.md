# Mô hình Logic Nghiệp vụ (Business Logic Model) - Unit 4 (u4-history)

## 1. Luồng Lấy Lịch sử Chấm công (Get Attendance History Flow)

1. Nhận yêu cầu từ nhân viên đã xác thực (JWT): Các tham số tùy chọn `startDate`, `endDate`, `page`, `limit`.
2. Xác thực JWT Token để lấy `userId` (được kế thừa từ Unit 1).
3. Xây dựng điều kiện truy vấn (Query Conditions):
   - Lọc theo `userId` (bắt buộc — nhân viên chỉ thấy lịch sử của chính mình).
   - Nếu `startDate` được cung cấp: lọc `date >= startOfDay(startDate)`.
   - Nếu `endDate` được cung cấp: lọc `date <= endOfDay(endDate)`.
4. Thực hiện truy vấn phân trang:
   - Sắp xếp theo `date` giảm dần (mới nhất trước).
   - Áp dụng `skip = (page - 1) * limit` và `take = limit`.
   - Đồng thời `count` tổng số bản ghi phù hợp (để tính `totalPages`).
5. Với mỗi `AttendanceSession` trong kết quả, nạp kèm (`include`):
   - `checkInRecord` (timestamp, latitude, longitude, photoUrl).
   - `checkOutRecord` (timestamp, latitude, longitude, photoUrl) — có thể `null` nếu session `OPEN`.
6. Trả về kết quả: `{ data: sessions[], total, page, limit, totalPages }`.

## 2. Các trường hợp đặc biệt (Edge Cases)

- **Empty State (E2-E1)**: Nếu kết quả truy vấn rỗng, vẫn trả về HTTP 200 với `data: []` và `total: 0`. Frontend xử lý hiển thị thông báo "Không có dữ liệu".
- **Session đang mở (OPEN)**: Session có `checkOutRecord = null` vẫn được trả về trong lịch sử; Frontend hiển thị dấu `—` hoặc `Chưa Check-out` ở cột giờ Check-out.
- **Tham số không hợp lệ**: Nếu `startDate > endDate` hoặc `page < 1` hoặc `limit > 100`, API trả về lỗi 400 Bad Request.
- **Không có tham số lọc**: Trả về toàn bộ lịch sử của người dùng theo thứ tự mới nhất, trang 1.
