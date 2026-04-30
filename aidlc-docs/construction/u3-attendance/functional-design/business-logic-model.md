# Mô hình Logic Nghiệp vụ (Business Logic Model) - Unit 3 (u3-attendance)

## 1. Luồng Check-in (Check-in Flow)
1. Nhận yêu cầu: Gửi lên GPS (lat, long), File ảnh.
2. Xác thực JWT Token để lấy thông tin nhân viên (được kế thừa từ Unit 1).
3. Kiểm tra tính vẹn toàn phiên (Session):
   - Truy vấn CSDL xem nhân viên có `AttendanceSession` nào ở trạng thái `OPEN` không.
   - Nếu có -> Ném lỗi `SESSION_ALREADY_OPEN` (Bad Request).
4. Xử lý ảnh:
   - Upload file ảnh lên Storage provider (S3 hoặc Local Disk Adapter).
   - Nhận lại `photoUrl`.
5. Ghi nhận dữ liệu:
   - Tạo mới bản ghi `AttendanceRecord` với loại là `CHECK_IN`.
   - Tạo mới bản ghi `AttendanceSession` trạng thái `OPEN`, liên kết với `Check-in record` vừa tạo, gắn ngày hiện tại.
6. Trả về kết quả: Thông tin bản ghi Check-in và Session hiện tại.

## 2. Luồng Check-out (Check-out Flow)
1. Nhận yêu cầu: Gửi lên GPS (lat, long), File ảnh.
2. Xác thực JWT Token để lấy thông tin nhân viên.
3. Kiểm tra tính vẹn toàn phiên (Session):
   - Truy vấn CSDL xem nhân viên có `AttendanceSession` nào ở trạng thái `OPEN` không.
   - Nếu không có -> Ném lỗi `NO_OPEN_SESSION_FOUND` (Bad Request).
4. Xử lý ảnh:
   - Upload file ảnh lên Storage provider.
   - Nhận lại `photoUrl`.
5. Ghi nhận dữ liệu:
   - Tạo mới bản ghi `AttendanceRecord` với loại là `CHECK_OUT`.
   - Cập nhật bản ghi `AttendanceSession` đang `OPEN`: gán `checkOutRecordId` = record vừa tạo, chuyển trạng thái thành `COMPLETED`.
6. Trả về kết quả: Thông tin bản ghi Check-out và Session vừa được hoàn thành.

## 3. Luồng Lấy trạng thái hiện tại (Get Current Status)
1. Xác thực người dùng qua JWT.
2. Lấy thông tin phiên làm việc mới nhất trong ngày của người dùng.
3. Trả về trạng thái để Client (Frontend) quyết định nên hiển thị nút "Check-in" hay "Check-out".
