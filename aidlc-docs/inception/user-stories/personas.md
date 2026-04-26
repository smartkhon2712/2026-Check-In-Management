# Personas (Chân dung người dùng)

## Persona 1: Nhân viên (Employee)

- **Mục tiêu chính**:
  - Chấm công đúng giờ và minh bạch.
  - Check in/check out nhanh chóng trên điện thoại.
  - Xem lịch sử để đối soát công.
- **Đặc điểm**:
  - Sử dụng smartphone có tích hợp GPS và camera.
  - Trình độ công nghệ cơ bản.
  - Làm việc theo ca, có thể có nhiều lần vào/ra (check in/check out) trong cùng một ngày.
- **Điểm đau (Pain points)**:
  - Mất kết nối mạng trong lúc chấm công.
  - Lỗi định vị hoặc lấy GPS chậm.
  - Quên check out.
- **Nhu cầu nghiệp vụ**:
  - Đăng nhập bằng username hoặc số điện thoại.
  - Bắt buộc tải lên ảnh bằng chứng (evidence) cho cả check in và check out.
  - Lọc lịch sử chấm công theo ngày.

## Persona 2: Quản trị viên (Admin)

- **Mục tiêu chính**:
  - Quản lý nhân sự và dữ liệu chấm công tập trung.
  - Xử lý các sai lệch dữ liệu một cách nhanh chóng.
  - Theo dõi ảnh bằng chứng cho từng bản ghi chấm công.
- **Đặc điểm**:
  - Làm việc chủ yếu trên web dashboard.
  - Phụ trách vận hành và kiểm soát dữ liệu của hệ thống.
- **Điểm đau (Pain points)**:
  - Dữ liệu chấm công có thể không đồng bộ do lỗi mạng hoặc người dùng quên thao tác.
  - Cần thao tác chỉnh sửa linh hoạt để chốt công nhanh chóng.
- **Nhu cầu nghiệp vụ**:
  - Thao tác CRUD (Tạo, Đọc, Cập nhật, Xóa) tài khoản nhân viên.
  - Xem và lọc danh sách chấm công của toàn hệ thống.
  - Chỉnh sửa thời điểm check in/check out khi cần thiết.

## Nguyên tắc ánh xạ Persona-Story (Persona-Story Mapping)

- Nhóm tính năng dùng chung (Common) sẽ gắn với tiền tố `C-*` (Ví dụ: `C1-S1`).
- Tính năng của Quản trị viên (Admin) sẽ gắn với tiền tố `A-*` (Ví dụ: `A1-S1`).
- Tính năng của Nhân viên (Employee) sẽ gắn với tiền tố `E-*` (Ví dụ: `E1-S1`).
- Trong mỗi story, phải ghi rõ Persona (Admin, Employee hoặc cả hai) được hưởng lợi trực tiếp từ chức năng đó.
