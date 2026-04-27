# Yêu cầu Phi chức năng (NFR Requirements) - U2 Users

## 1. Yêu cầu Hiệu năng và Khả năng Mở rộng (Scalability & Performance)
- **Quy mô dữ liệu**: Tối đa 1000 nhân viên trong hệ thống MVP.
- **Phân trang & Tìm kiếm**: Mặc dù quy mô 1000 records là tương đối nhỏ với DB, hệ thống bắt buộc sử dụng cơ chế Server-side Pagination và Server-side Search để tối ưu thời gian tải trang và chuẩn bị cho khả năng mở rộng trong tương lai. Frontend sẽ chỉ render dữ liệu theo từng trang.

## 2. Yêu cầu Bảo mật (Security)
- **Rate Limiting**: Để chống các cuộc tấn công Brute Force và lạm dụng API (ví dụ spam API tạo tài khoản hoặc đặt lại mật khẩu), hệ thống bắt buộc áp dụng Rate Limiting trên tất cả các API của Unit 2, đặc biệt là endpoint `POST /users` và `POST /users/:id/reset-password`.
- **Authorization**: Tất cả các thao tác với API của U2 chỉ cho phép user sở hữu token hợp lệ với `role = ADMIN`.
- **Data Privacy**: Tuyệt đối không trả về `passwordHash` trong các endpoint lấy dữ liệu.

## 3. Theo dõi và Độ tin cậy (Audit & Reliability)
- **Audit Logging**: Các thao tác nhạy cảm (Tạo, Sửa, Xóa mềm, Reset mật khẩu) được thỏa thuận sẽ **bỏ qua ở MVP (làm sau)**. Hệ thống hiện tại không bắt buộc lưu Audit Log chi tiết.
- **Data Integrity**: Cập nhật cơ chế Soft Delete (`deletedAt`) thay vì Hard Delete để đảm bảo dữ liệu Lịch sử chấm công ở Unit 3, 4, 5 không bị mất tham chiếu khi nhân viên nghỉ việc.

## 4. Tính Khả dụng (Availability)
- Áp dụng các yêu cầu tính khả dụng ở mức tiêu chuẩn của hệ thống chung, đảm bảo API luôn phản hồi (kể cả khi Rate Limit bị kích hoạt sẽ phản hồi mã 429).
