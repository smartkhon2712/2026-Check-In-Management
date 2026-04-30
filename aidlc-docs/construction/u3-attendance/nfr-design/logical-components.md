# Logical Components - Unit 3 (u3-attendance)

## 1. Storage Provider Component (Abstracted)
- **Mô tả**: Thành phần chịu trách nhiệm nhận file nhị phân (Buffer) từ luồng HTTP request và lưu nó vào nơi lưu trữ.
- **Giao diện (Interface)**: Có một hàm `uploadPhoto(file: Buffer, filename: string): Promise<string>` trả về URL public của ảnh.
- **Đặc tính Phi chức năng**: Có khả năng "Fail-fast" (Ném lỗi ngay lập tức khi không kết nối được để Fallback xử lý).

## 2. Attendance Session Manager Component
- **Mô tả**: Chịu trách nhiệm đảm bảo tính nhất quán dữ liệu của phiên làm việc.
- **Tính năng NFR**: Cần truy vấn nhanh bảng Session của user hiện tại, sử dụng Index trên cột `userId` và `status` của bảng `AttendanceSession` trong Database để tối ưu hiệu suất truy vấn đầu giờ.

## 3. Photo Compression Component (Frontend)
- **Mô tả**: Đặt tại giao diện Next.js, thành phần này đọc trực tiếp stream từ Camera, đẩy ra HTML `<canvas>` và xuất ra định dạng `.webp` hoặc `.jpeg` nén.
- **Tính năng NFR**: Tối ưu băng thông mạng. Tiết kiệm dung lượng bộ nhớ trên Client. Đảm bảo file được gửi tới server luôn < 1MB.
