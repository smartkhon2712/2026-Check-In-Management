# Domain Entities - Unit 3 (u3-attendance)

## 1. Mức thiết kế (Design Level)
Tài liệu này mô tả cấu trúc dữ liệu khái niệm cho Unit 3. Các thực thể này tập trung vào logic nghiệp vụ chấm công, không mang tính phụ thuộc vào hệ quản trị cơ sở dữ liệu.

## 2. Các thực thể chính (Core Entities)

### 2.1 AttendanceRecord
Đại diện cho một sự kiện chấm công (Check-in hoặc Check-out).

**Thuộc tính:**
- `id` (UUID): Định danh duy nhất
- `userId` (UUID): ID của nhân viên (tham chiếu từ U2)
- `sessionId` (UUID): ID của phiên làm việc (nối check-in và check-out với nhau)
- `type` (Enum): `CHECK_IN` hoặc `CHECK_OUT`
- `timestamp` (DateTime): Thời gian thực hiện chấm công (do server ghi nhận)
- `latitude` (Float): Vĩ độ GPS
- `longitude` (Float): Kinh độ GPS
- `photoUrl` (String): Đường dẫn URL lưu trữ ảnh selfie bằng chứng
- `status` (Enum): `VALID`, `PENDING_REVIEW`, `INVALID` (mặc định VALID, dành cho tương lai)

### 2.2 AttendanceSession
Đại diện cho một phiên làm việc trong ngày (từ lúc Check-in đến lúc Check-out).

**Thuộc tính:**
- `id` (UUID): Định danh duy nhất của phiên
- `userId` (UUID): ID của nhân viên
- `checkInRecordId` (UUID): Liên kết đến sự kiện Check-in
- `checkOutRecordId` (UUID, nullable): Liên kết đến sự kiện Check-out (nếu null nghĩa là phiên đang mở)
- `date` (Date): Ngày làm việc (theo timezone của server hoặc local, chuẩn hóa về dạng YYYY-MM-DD)
- `status` (Enum): `OPEN`, `COMPLETED`
