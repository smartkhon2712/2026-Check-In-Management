# User Stories (Câu chuyện người dùng)

**Quy ước:**
- **Ưu tiên**: Must/Should/Could.
- **Định dạng chấp nhận**: Given-When-Then.
- **Cấu trúc**: Journey-based (Dựa trên hành trình), sắp xếp theo thứ tự phụ thuộc logic.
- **Nguyên tắc**: Tách riêng story xử lý lỗi/ngoại lệ theo yêu cầu.
- **Tiền tố ID**: `C` (Common - Chung), `A` (Admin - Quản trị viên), `E` (Employee - Nhân viên).

## Epic 1 - Đăng nhập và phiên đăng nhập (Core/Chung)
*(Ghi chú: Admin dùng tài khoản được seed sẵn để đăng nhập, sau đó mới tạo tài khoản cho Employee)*

### C1-S1 (Must) Đăng nhập bằng username + mật khẩu

- **Persona**: Employee, Admin
- **User Story**:
  - As a User, I want to login with username and password so that I can access the system. (Là một Người dùng, tôi muốn đăng nhập bằng username và mật khẩu để truy cập hệ thống).
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** tài khoản hợp lệ, **when** nhập username + mật khẩu đúng, **then** hệ thống trả về access token, refresh token và điều hướng đúng theo role (Admin vào trang quản trị, Employee vào trang chấm công).
  - **Given** mật khẩu sai, **when** gửi yêu cầu đăng nhập, **then** hệ thống từ chối và hiện thông báo lỗi xác thực.

### C1-S2 (Must) Đăng nhập bằng số điện thoại + mật khẩu

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want to login with phone number and password so that I can sign in without remembering username.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** số điện thoại đã đăng ký, **when** nhập số điện thoại + mật khẩu đúng, **then** đăng nhập thành công và nhận token.
  - **Given** số điện thoại không tồn tại, **when** gửi yêu cầu đăng nhập, **then** hệ thống trả về lỗi thất bại với thông điệp phù hợp.

### C1-E1 (Must) Lỗi đăng nhập do thiếu thông tin bắt buộc

- **Persona**: Employee, Admin
- **User Story**:
  - As a User, I want clear validation errors so that I can correct input quickly.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** bỏ trống trường loginId (username/số điện thoại) hoặc password, **when** bấm đăng nhập, **then** hệ thống trả về lỗi validation rõ ràng.

### C1-S3 (Should) Đổi mật khẩu sau khi đăng nhập

- **Persona**: Employee, Admin
- **User Story**:
  - As a User, I want to change my password so that my account stays secure.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** token hợp lệ và mật khẩu cũ đúng, **when** gửi yêu cầu đổi mật khẩu mới hợp lệ, **then** mật khẩu được cập nhật thành công.
  - **Given** mật khẩu cũ sai, **when** gửi yêu cầu, **then** hệ thống từ chối thay đổi mật khẩu.

## Epic 2 - Quản lý tài khoản nhân viên (Admin Journey)
*(Ghi chú: Cần thực hiện ngay sau Epic 1 vì hệ thống không có tính năng đăng ký, Admin bắt buộc phải tạo tài khoản thì Nhân viên mới có thể sử dụng)*

### A1-S1 (Must) Tạo tài khoản nhân viên

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to create employee accounts so that new employees can use the system.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** thông tin hợp lệ (tên, sđt, mật khẩu) và username chưa tồn tại, **when** lưu tạo mới, **then** tài khoản được lưu thành công với role là `employee`.

### A1-S2 (Must) Cập nhật thông tin tài khoản

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to update employee account details so that user information stays accurate.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** tài khoản nhân viên đang tồn tại, **when** cập nhật thông tin hợp lệ, **then** hệ thống lưu các thay đổi thành công.

### A1-S3 (Must) Xóa tài khoản nhân viên

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to delete employee accounts so that inactive users are removed.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** tài khoản tồn tại, **when** thực hiện thao tác xóa tài khoản, **then** tài khoản được xóa (hoặc vô hiệu hóa) theo đúng chính sách của hệ thống.

### A1-S4 (Must) Đặt lại (Reset) mật khẩu nhân viên

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to reset employee passwords so that account access can be recovered.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** tài khoản tồn tại, **when** thực hiện reset mật khẩu, **then** mật khẩu mới được cập nhật (và mã hóa) theo quy tắc bảo mật cơ bản.

### A1-E1 (Must) Xử lý lỗi trùng username khi tạo mới

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want duplicate username prevention so that account identities remain unique.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** username đã tồn tại trong hệ thống, **when** cố gắng tạo tài khoản, **then** hệ thống từ chối và trả về thông điệp báo trùng lặp.

## Epic 3 - Check in/Check out nhiều phiên trong ngày (Employee Journey)

### E1-S1 (Must) Check in bắt buộc kèm GPS và ảnh bằng chứng

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want to check in with location and photo evidence so that attendance is verifiable.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** đã đăng nhập và cho phép quyền GPS/camera, **when** thực hiện check in với ảnh hợp lệ, **then** hệ thống lưu thời gian, tọa độ (lat/lng) và URL ảnh cho lần check in.
  - **Given** thiếu ảnh check in, **when** gửi yêu cầu, **then** hệ thống từ chối thao tác check in.

### E1-S2 (Must) Check out bắt buộc kèm GPS và ảnh bằng chứng

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want to check out with location and photo evidence so that my session is complete.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** có phiên chấm công đang mở, **when** thực hiện check out với ảnh hợp lệ, **then** hệ thống lưu thời gian, tọa độ (lat/lng) và URL ảnh cho lần check out.
  - **Given** thiếu ảnh check out, **when** gửi yêu cầu, **then** hệ thống từ chối thao tác check out.

### E1-S3 (Must) Hỗ trợ nhiều phiên check in/check out trong cùng một ngày

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want multiple attendance sessions per day so that shift-based work is recorded correctly.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** đã có ít nhất 1 phiên chấm công đã đóng trong ngày, **when** check in lần tiếp theo, **then** hệ thống cho phép tạo phiên mới.
  - **Given** phiên trước chưa check out, **when** thao tác check in tiếp, **then** hệ thống xử lý theo quy tắc nhất quán (từ chối hoặc hướng dẫn người dùng check out phiên đang mở).

### E1-E1 (Must) Lỗi khi không lấy được dữ liệu GPS

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want meaningful errors when GPS fails so that I know how to retry.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** thiết bị không cấp quyền vị trí hoặc không lấy được tọa độ, **when** thực hiện check in/check out, **then** hệ thống từ chối thao tác và thông báo cách khắc phục.

### E1-E2 (Must) Lỗi khi tải ảnh (upload) thất bại

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want upload failure feedback so that I can retry without confusion.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** mạng không ổn định hoặc file ảnh không hợp lệ, **when** upload ảnh, **then** hệ thống thông báo lỗi và không tạo bản ghi chấm công (để tránh bản ghi thiếu dữ liệu).

## Epic 4 - Lịch sử chấm công cá nhân (Employee Journey)

### E2-S1 (Must) Xem lịch sử chấm công theo danh sách

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want to view my attendance history so that I can verify my records.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** đã đăng nhập, **when** truy cập trang lịch sử, **then** hệ thống hiển thị danh sách bản ghi check in/check out của chính bản thân.

### E2-S2 (Must) Lọc lịch sử theo ngày

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want to filter attendance by date so that I can quickly find records.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** có tham số ngày truyền vào, **when** lọc dữ liệu, **then** hệ thống trả về các bản ghi khớp với ngày được chọn.

### E2-E1 (Should) Hiển thị thông báo khi không có dữ liệu (Empty State)

- **Persona**: Employee
- **User Story**:
  - As an Employee, I want an empty-state message so that I understand there are no records.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** khoảng thời gian lọc không có bản ghi nào, **when** xem lịch sử, **then** hệ thống hiển thị trạng thái trống (empty state) rõ ràng thay vì báo lỗi hệ thống.

## Epic 5 - Quản lý chấm công toàn hệ thống (Admin Journey)

### A2-S1 (Must) Xem danh sách chấm công toàn bộ nhân viên

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to view all attendance records so that I can monitor workforce attendance.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** đã đăng nhập với role `admin`, **when** truy cập màn hình quản lý chấm công, **then** hệ thống hiển thị danh sách toàn bộ các bản ghi chấm công.

### A2-S2 (Must) Lọc theo nhân viên và khoảng ngày

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to filter records by employee and date range so that I can find records quickly.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** tham số `employeeId` và `fromDate` / `toDate` hợp lệ, **when** thực hiện lọc, **then** hệ thống trả về tập bản ghi thỏa mãn điều kiện.

### A2-S3 (Must) Xem ảnh bằng chứng của lượt check in/check out

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to view attendance evidence images so that records can be verified.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** bản ghi chấm công có chứa URL ảnh, **when** mở xem chi tiết, **then** hệ thống tải và hiển thị thành công ảnh check in/check out.

### A2-S4 (Must) Chỉnh sửa giờ check in/check out

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want to edit attendance timestamps so that operational issues can be corrected.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** bản ghi chấm công tồn tại, **when** cập nhật `checkin_time` hoặc `checkout_time` với giá trị hợp lệ, **then** hệ thống lưu thông tin cập nhật thành công.

### A2-E1 (Must) Xử lý lỗi cập nhật dữ liệu không hợp lệ

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want validation errors when editing invalid attendance data so that data integrity is preserved.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** `checkout_time` nhỏ hơn `checkin_time` hoặc dữ liệu sai định dạng, **when** lưu chỉnh sửa, **then** hệ thống từ chối cập nhật và trả về thông báo lỗi validation.

## Epic 6 - Kế hoạch tương lai (Future-ready Story, non-MVP)

### A3-S1 (Could) Nhật ký lưu vết (Audit trail) cho thao tác sửa chấm công

- **Persona**: Admin
- **User Story**:
  - As an Admin, I want attendance edit actions to be audited so that changes are traceable.
- **Acceptance Criteria (Given-When-Then)**:
  - **Given** admin cập nhật bản ghi chấm công, **when** thao tác thành công, **then** hệ thống tạo bản ghi audit gồm: người sửa, thời điểm sửa, và dữ liệu trước/sau thay đổi.
  - **Given** thực hiện truy vấn lịch sử audit, **when** lọc theo ID bản ghi chấm công, **then** hệ thống hiển thị đầy đủ timeline các thay đổi.

## Kiểm tra INVEST (Tổng quan)

- **Independent (Độc lập)**: Đã tách theo luồng hành vi nhỏ, có thể triển khai tăng dần.
- **Negotiable (Có thể thương lượng)**: Mức ưu tiên (Must/Should/Could) và phạm vi có thể điều chỉnh linh hoạt theo từng sprint.
- **Valuable (Đem lại giá trị)**: Mỗi story đều mang lại giá trị trực tiếp cho Employee hoặc Admin.
- **Estimable (Có thể ước lượng)**: Mỗi story đều nhỏ gọn, với Acceptance Criteria rõ ràng.
- **Small (Nhỏ gọn)**: Phân rã theo hướng fine-grained, tránh các story quá lớn và chung chung.
- **Testable (Có thể kiểm thử)**: Mọi story đều có định dạng Given-When-Then để kỹ sư QA và Developer dễ dàng kiểm thử.
