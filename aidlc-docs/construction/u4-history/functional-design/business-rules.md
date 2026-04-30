# Quy tắc Nghiệp vụ (Business Rules) - Unit 4 (u4-history)

## 1. Quyền truy cập (Access Control)

- **BR-U4-01**: Chỉ người dùng đã xác thực (có Access Token hợp lệ) mới được phép truy cập lịch sử.
- **BR-U4-02**: Mỗi nhân viên chỉ được xem lịch sử của chính mình. `userId` được lấy từ JWT payload, không phải từ query parameter do client gửi lên (ngăn chặn truy cập dữ liệu của người khác).

## 2. Quy tắc Lọc Ngày (Date Filter Rules)

- **BR-U4-03**: Tham số `startDate` và `endDate` là tùy chọn (optional). Nếu không cung cấp, trả về toàn bộ lịch sử.
- **BR-U4-04**: Nếu chỉ cung cấp `startDate`, lọc từ đầu ngày `startDate` đến hiện tại.
- **BR-U4-05**: Nếu chỉ cung cấp `endDate`, lọc từ đầu lịch sử đến cuối ngày `endDate`.
- **BR-U4-06**: Nếu `startDate > endDate`, API trả về lỗi 400 Bad Request với thông báo rõ ràng.
- **BR-U4-07**: Định dạng ngày tháng đầu vào: `YYYY-MM-DD` (chuẩn ISO 8601 date only).

## 3. Quy tắc Phân trang (Pagination Rules)

- **BR-U4-08**: Giá trị mặc định: `page = 1`, `limit = 10`.
- **BR-U4-09**: Giới hạn tối đa `limit = 100` (phòng trường hợp yêu cầu quá nhiều dữ liệu một lúc).
- **BR-U4-10**: `page` phải là số nguyên dương (>= 1). Nếu không, trả về 400.
- **BR-U4-11**: Response phải bao gồm metadata phân trang: `{ total, page, limit, totalPages }`.

## 4. Quy tắc Hiển thị Dữ liệu (Data Display Rules)

- **BR-U4-12**: Kết quả được sắp xếp theo `date` giảm dần (session gần nhất hiện đầu tiên).
- **BR-U4-13**: Session trạng thái `OPEN` (chưa Check-out) vẫn được đưa vào kết quả, với `checkOutRecord = null`.
- **BR-U4-14**: Mỗi session trong kết quả bao gồm thông tin đầy đủ: ngày, giờ check-in, giờ check-out (nếu có), tọa độ GPS, URL ảnh.
- **BR-U4-15**: Khi kết quả rỗng, API trả về `{ data: [], total: 0, page: 1, limit: 10, totalPages: 0 }` với HTTP 200 (không phải 404).
