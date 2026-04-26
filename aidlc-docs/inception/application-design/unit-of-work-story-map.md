# Ánh xạ Câu chuyện người dùng vào Unit (Unit of Work Story Map)

## Quy tắc Ánh xạ (Mapping Rules)

- Mỗi câu chuyện (Story) có duy nhất một Unit chịu trách nhiệm chính.
- Các phụ thuộc bổ trợ được liệt kê khi cần thiết.

## U1 Auth & Phiên đăng nhập

- `C1-S1` Đăng nhập bằng username + mật khẩu
- `C1-S2` Đăng nhập bằng số điện thoại + mật khẩu
- `C1-E1` Lỗi đăng nhập do thiếu thông tin bắt buộc
- `C1-S3` Đổi mật khẩu sau khi đăng nhập
- *Phụ thuộc bổ trợ: không có (là unit nền tảng về định danh và bảo mật)*

## U2 Quản lý tài khoản nhân viên (Users)

- `A1-S1` Tạo tài khoản nhân viên
- `A1-S2` Cập nhật thông tin tài khoản
- `A1-S3` Xóa tài khoản nhân viên
- `A1-S4` Đặt lại (Reset) mật khẩu nhân viên
- `A1-E1` Xử lý lỗi trùng username khi tạo mới
- *Phụ thuộc bổ trợ: Cần U1 cung cấp cơ chế phân quyền Role Admin và tài khoản Admin mặc định (bootstrap).*

## U3 Check in/Check out (Attendance Checkin/Checkout)

- `E1-S1` Check in bắt buộc kèm GPS và ảnh bằng chứng
- `E1-S2` Check out bắt buộc kèm GPS và ảnh bằng chứng
- `E1-S3` Hỗ trợ nhiều phiên check in/check out trong cùng một ngày
- `E1-E1` Lỗi khi không lấy được dữ liệu GPS
- `E1-E2` Lỗi khi tải ảnh (upload) thất bại

## U4 Lịch sử cá nhân (Attendance History)

- `E2-S1` Xem lịch sử chấm công theo danh sách
- `E2-S2` Lọc lịch sử theo ngày
- `E2-E1` Hiển thị thông báo khi không có dữ liệu (Empty State)

## U5 Quản lý chấm công toàn hệ thống (Admin Attendance)

- `A2-S1` Xem danh sách chấm công toàn bộ nhân viên
- `A2-S2` Lọc theo nhân viên và khoảng ngày
- `A2-S3` Xem ảnh bằng chứng của lượt check in/check out
- `A2-S4` Chỉnh sửa giờ check in/check out
- `A2-E1` Xử lý lỗi cập nhật dữ liệu không hợp lệ
- `A3-S1` Kế hoạch tương lai: Nhật ký lưu vết Audit trail (Story mức Could / Chưa làm MVP)

## Kiểm tra Độ bao phủ (Coverage Check)

- Tổng số stories: 20
- Story chưa được gán: 0
- Các phần chồng chéo cần phối hợp:
  - U3/U4/U5 chia sẻ chung mô hình dữ liệu Attendance.
  - U1 bảo vệ tất cả các truy cập dành cho nghiệp vụ tại U2-U5.
