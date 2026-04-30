# Quy tắc nghiệp vụ (Business Rules) - Unit 3 (u3-attendance)

## 1. Quy tắc về Dữ liệu bắt buộc
- **BR-1.1**: Cả Check-in và Check-out đều bắt buộc phải có tọa độ GPS (Latitude, Longitude).
- **BR-1.2**: Cả Check-in và Check-out đều bắt buộc phải có ảnh bằng chứng (photoUrl). Ảnh phải do client upload.
- **BR-1.3**: Nếu không có kết nối mạng hoặc không lấy được tọa độ GPS, hệ thống sẽ chặn thao tác và hiển thị lỗi, yêu cầu người dùng thử lại.

## 2. Quy tắc về Phiên làm việc (Session Integrity)
- **BR-2.1 (Open Session Check-in)**: Một nhân viên không thể thực hiện Check-in mới nếu họ đang có một "phiên đang mở" (phiên đã Check-in nhưng chưa Check-out).
- **BR-2.2 (Check-out Yêu cầu)**: Thao tác Check-out chỉ hợp lệ khi nhân viên có một phiên làm việc đang mở. Nếu không có phiên đang mở, hành động Check-out sẽ bị từ chối.
- **BR-2.3 (Nhiều phiên trong ngày)**: Một nhân viên có thể có nhiều phiên làm việc trong một ngày (vd: Check-in sáng, Check-out trưa, Check-in chiều, Check-out tối), miễn là tuân thủ quy tắc xen kẽ (không có 2 phiên mở cùng lúc).

## 3. Quy tắc về Định vị GPS
- **BR-3.1**: Hệ thống chỉ ghi nhận tọa độ thiết bị gửi lên, không thực hiện xác thực Geofencing (không tính toán khoảng cách tới văn phòng).

## 4. Quy tắc về Ảnh bằng chứng
- **BR-4.1**: Client có trách nhiệm nén ảnh xuống kích thước nhỏ (dưới 1MB) trước khi gửi qua FormData.
- **BR-4.2**: Định dạng tệp được chấp nhận: JPEG, PNG, WEBP.
