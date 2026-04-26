# Tài liệu Yêu cầu (Requirements Document)

## Tóm tắt Phân tích Yêu cầu

- Yêu cầu từ người dùng: Sử dụng AI-DLC, hãy implement theo steering
- Loại dự án: Dự án mới (New Project)
- Phạm vi ước tính: Toàn bộ hệ thống (frontend + backend + database)
- Độ phức tạp ước tính: Trung bình đến Phức tạp
- Mức độ chi tiết yêu cầu: Tiêu chuẩn

## Ngữ cảnh Dự án

Hệ thống là một ứng dụng web quản lý chấm công với 2 vai trò chính:

- Nhân viên (Employee): Đăng nhập, check in/check out với GPS và ảnh bằng chứng (evidence), xem lịch sử chấm công của bản thân.
- Quản trị viên (Admin): Quản lý người dùng, quản lý dữ liệu chấm công và giám sát hệ thống.

## Yêu cầu Chức năng đã Xác nhận (Functional Requirements)

### FR-01 Xác thực (Authentication)

- Hệ thống phải hỗ trợ đăng nhập bằng số điện thoại hoặc username cùng với mật khẩu (chỉ cần nhập 1 trong 2).
- Hệ thống phải hỗ trợ chức năng đổi mật khẩu.
- Mật khẩu phải được mã hóa (hash bằng bcrypt) trước khi lưu trữ vào cơ sở dữ liệu.
- Hệ thống phải implement luồng JWT access token và refresh token.
- Hệ thống phải cung cấp một tài khoản admin mặc định khi khởi tạo cơ sở dữ liệu (seed data).

### FR-02 Quản lý Người dùng và Vai trò

- Hệ thống phải hỗ trợ 2 vai trò: `admin` và `employee`.
- Admin có quyền tạo mới, cập nhật, xóa tài khoản người dùng.
- Admin có quyền reset mật khẩu của người dùng.

### FR-03 Chấm công (Attendance Capture)

- Hệ thống phải cho phép nhiều lần check in/check out trong cùng 1 ngày (hỗ trợ ca/kíp).
- Hành động check in và check out phải lưu lại thời gian và tọa độ GPS (lat, long).
- Không bắt buộc chặn thao tác dựa trên geofence (bán kính vị trí); GPS chỉ được lưu lại để làm hồ sơ.
- Bắt buộc phải có ảnh bằng chứng (evidence image) cho cả check in và check out.

### FR-04 Lịch sử Chấm công và Truy vấn

- Nhân viên được phép xem lịch sử chấm công của chính mình và có thể lọc (filter) theo ngày.
- Admin được phép xem toàn bộ dữ liệu check in/check out của tất cả nhân viên.
- Admin có thể lọc dữ liệu chấm công theo nhân viên và khoảng thời gian (từ ngày - đến ngày).
- Admin có thể xem ảnh bằng chứng liên kết với các lượt chấm công.

### FR-05 Chỉnh sửa Chấm công

- Admin được phép chỉnh sửa thông tin ngày giờ check in/check out.
- Quyết định hiện tại cho phép admin chỉnh sửa không giới hạn (không bắt buộc lưu audit trail trong giai đoạn MVP này).

### FR-06 Lưu trữ Hình ảnh

- Trong giai đoạn MVP, ảnh bằng chứng được lưu trữ local cho cả môi trường development và production.
- Việc tích hợp AWS S3 được hoãn lại cho các giai đoạn sau.

## Yêu cầu Phi chức năng đã Xác nhận (Non-Functional Requirements)

### NFR-01 Hiệu năng

- Mục tiêu MVP: Hỗ trợ tối đa 200 người dùng đồng thời, ưu tiên sự ổn định.

### NFR-02 Xử lý Múi giờ và Ngày tháng

- Múi giờ của hệ thống được cố định là `Asia/Ho_Chi_Minh`.
- Quá trình xử lý và hiển thị ngày giờ phải được chuẩn hóa theo múi giờ này trong giai đoạn MVP.

### NFR-03 Chiến lược Kiểm thử (Testing)

- Ưu tiên viết unit test cho các logic cốt lõi ở backend.
- Integration test và automated test cho frontend nằm ngoài phạm vi yêu cầu ban đầu.

### NFR-04 Phạm vi Bảo mật Cơ bản (Security Baseline)

- Bỏ qua (opt-out) các quy tắc mở rộng về Security Baseline cho dự án này ở giai đoạn hiện tại.
- Các thực hành bảo mật vẫn nên tuân theo mặc định của framework, nhưng các quy tắc mở rộng không phải là điều kiện bắt buộc (blocking constraints).

### NFR-05 Phạm vi Kiểm thử Dựa trên Thuộc tính (Property-Based Testing)

- Bỏ qua (opt-out) các quy tắc mở rộng về Property-Based Testing cho dự án này ở giai đoạn hiện tại.

## Mô hình Dữ liệu Chính (Core Data Model)

Dựa trên thiết kế ERD từ tài liệu steering, hệ thống cần quản lý 2 thực thể chính:

- **Users (Người dùng)**:
  - Các trường thông tin: `id`, `username` (duy nhất), `phone`, `password` (đã được hash), `name`, `role` (`admin` hoặc `employee`), `created_at`.
- **Attendance (Chấm công)**:
  - Các trường thông tin: `id`, `user_id` (khóa ngoại liên kết với Users), `checkin_time`, `checkout_time`, `checkin_lat`, `checkin_lng`, `checkout_lat`, `checkout_lng`, `checkin_image_url`, `checkout_image_url`, `created_at`.
  - Một `User` có thể có nhiều `Attendance` (Quan hệ 1-N).

## Kiến trúc và Công nghệ (API and Architecture Direction)

- **Frontend**: Next.js (App Router), React, TypeScript.
  - Thư viện/Công cụ: Tailwind CSS, Shadcn/UI, React Hook Form, Zod, Axios, Zustand.
- **Backend**: NestJS, TypeScript.
  - Thư viện/Công cụ: JWT, bcrypt, multer, class-validator.
- **Database & ORM**: PostgreSQL, Prisma ORM.
- **Mô hình Kiến trúc & Deployment**:
  - Tách biệt frontend và backend.
  - Frontend và Backend deploy trên AWS EC2.
  - Database sử dụng Docker cho local/dev và AWS RDS cho production.
- **CI/CD & Docker**: Sử dụng GitHub Actions pipeline (Test -> Build -> Docker -> Registry). Frontend và Backend đều được build thành Docker image.
- **Các domain API cốt lõi**:
  - `Auth`: login, change-password, refresh-token, logout.
  - `Users`: CRUD dành cho admin.
  - `Attendance`: checkin, checkout, history.
  - `Admin Attendance`: truy vấn và cập nhật bản ghi chấm công.
- **Cấu hình Biến môi trường (Environment Variables)**:
  - Frontend: `API_BASE_URL`
  - Backend: `DB_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `JWT_REFRESH_EXPIRES_IN`. (Các cấu hình AWS S3 tạm hoãn trong MVP).

## Ngoài Phạm vi (Out of Scope) cho Giai đoạn này

- Bắt buộc giới hạn chấm công theo geofence.
- Bắt buộc sử dụng AWS S3 làm nơi lưu trữ ảnh trong MVP.
- Áp dụng Property-based testing.
- Bắt buộc vượt qua các bài kiểm tra bảo mật nghiêm ngặt (Security extension mandatory gates).

## Rủi ro và Lưu ý Tiếp theo

- Việc cho phép admin chỉnh sửa dữ liệu chấm công không giới hạn mà không có audit trail có thể làm giảm khả năng truy xuất nguồn gốc dữ liệu và tính tuân thủ.
- Việc lưu trữ ảnh local trên môi trường production MVP mang lại rủi ro về khả năng mở rộng và sao lưu; cần lên kế hoạch chuyển đổi sang object storage (như S3) trong tương lai.
- Việc cho phép nhiều phiên chấm công (multi-session) trong một ngày đòi hỏi các quy tắc xác thực cẩn thận để tránh việc bắt cặp check in/check out không nhất quán.
