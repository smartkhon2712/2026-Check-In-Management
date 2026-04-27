# Mô hình Logic Nghiệp vụ (Business Logic Model) - U2 Users

## Luồng tạo tài khoản nhân viên (A1-S1, A1-E1)

1. Admin gửi yêu cầu tạo tài khoản mới với các thông tin: username, phone, full_name, employee_id, password, role.
2. Hệ thống kiểm tra quyền của người gửi (phải là ADMIN).
3. Hệ thống kiểm tra dữ liệu đầu vào (định dạng, độ dài, chính sách mật khẩu).
4. Hệ thống kiểm tra tính duy nhất của `username`, `phone`, `employee_id`.
   - Nếu bị trùng với một tài khoản đang hoạt động: Trả về lỗi `VALIDATION_ERROR` tương ứng.
   - Nếu bị trùng với một tài khoản đã bị soft delete: Trả về lỗi (hoặc cho phép khôi phục tùy policy, nhưng MVP trả về lỗi).
5. Mã hóa mật khẩu (`passwordHash`).
6. Lưu thông tin User mới vào cơ sở dữ liệu.
7. Trả về thông tin User (không bao gồm passwordHash).

## Luồng cập nhật thông tin tài khoản (A1-S2)

1. Admin gửi yêu cầu cập nhật thông tin (`full_name`, `phone`, `role`) cho một `userId` cụ thể.
2. Hệ thống kiểm tra quyền ADMIN.
3. Hệ thống kiểm tra xem `userId` có tồn tại và chưa bị soft delete không.
4. Nếu cập nhật `phone`, kiểm tra tính duy nhất của `phone` mới.
5. Cập nhật thông tin vào cơ sở dữ liệu.
6. Trả về thông tin User đã được cập nhật.

## Luồng xóa tài khoản nhân viên (A1-S3)

1. Admin gửi yêu cầu xóa một `userId` cụ thể.
2. Hệ thống kiểm tra quyền ADMIN.
3. Hệ thống kiểm tra `userId` có tồn tại và chưa bị xóa hay không.
4. Ngăn chặn việc Admin tự xóa chính tài khoản của mình.
5. Thực hiện Soft Delete: Cập nhật trường `deletedAt` = thời gian hiện tại.
6. (Tùy chọn) Vô hiệu hóa tất cả các phiên đăng nhập (refresh sessions) đang hoạt động của user bị xóa.
7. Trả về thông báo thành công.

## Luồng đặt lại mật khẩu nhân viên (A1-S4)

1. Admin gửi yêu cầu đặt lại mật khẩu với `newPassword` cho một `userId` cụ thể.
2. Hệ thống kiểm tra quyền ADMIN.
3. Hệ thống kiểm tra tính hợp lệ của `newPassword` (tối thiểu 8 ký tự, hoa, thường, số).
4. Hệ thống kiểm tra `userId` có tồn tại và chưa bị xóa.
5. Mã hóa `newPassword` thành `passwordHash`.
6. Cập nhật `passwordHash` vào cơ sở dữ liệu.
7. Vô hiệu hóa tất cả các phiên đăng nhập cũ (RefreshSession) của user đó để buộc họ phải đăng nhập lại.
8. Trả về thông báo thành công.

## Luồng lấy danh sách nhân viên

1. Admin yêu cầu lấy danh sách nhân viên.
2. Hệ thống kiểm tra quyền ADMIN.
3. Truy vấn danh sách User từ cơ sở dữ liệu với điều kiện `deletedAt` IS NULL.
4. Có thể hỗ trợ phân trang và tìm kiếm theo tên hoặc mã nhân viên (MVP có thể trả về toàn bộ).
5. Trả về danh sách thông tin User (không chứa passwordHash).
