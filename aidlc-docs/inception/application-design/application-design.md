# Tóm tắt Thiết kế Ứng dụng (Application Design Summary)

## Quyết định Thiết kế (Design Decisions Used)

- Quá trình lên kế hoạch chi tiết Thiết kế Ứng dụng đã được bỏ qua theo yêu cầu của người dùng để chuyển thẳng đến khâu Units Planning/Units Generation.
- Đã áp dụng các lựa chọn thiết kế mặc định phù hợp với Requirements và User Stories:
  - Phân rã Backend: Mô hình Hybrid domain-first module.
  - Phân rã Frontend: Mô hình Hybrid base chia sẻ + container theo từng vai trò (role-specific).
  - Giao ước API (API contracts): Ưu tiên sử dụng DTO (DTO-first).
  - Điều phối luồng chấm công: Các Service hướng UseCase.
  - Lưu trữ ảnh bằng chứng: Trừu tượng hóa qua `StorageService` với Local Storage cho MVP.
  - Giao tiếp giữa các component: Gọi đồng bộ qua REST/Service (synchronous calls).
  - Khả năng Audit (sẵn sàng cho tương lai): Chỉ định nghĩa interface dưới dạng Audit port (Extension).
  - Chiến lược chia nhỏ Unit: Bao gồm 5 unit (Auth, Users, Checkin/Checkout, History, Admin Attendance).

## Danh mục Tài liệu (Artifacts Index)

- `components.md`: Trách nhiệm của các component và interfaces.
- `component-methods.md`: Chữ ký phương thức và giao ước I/O (I/O contracts).
- `services.md`: Thiết kế điều phối lớp dịch vụ (Service orchestration).
- `component-dependency.md`: Mô hình phụ thuộc và giao tiếp.

## Xác thực Tính nhất quán (Consistency Validation)

- Tất cả các nghiệp vụ chức năng bắt buộc từ requirements đều đã được ánh xạ vào components.
- Toàn bộ User Stories đã được bao phủ bởi ranh giới các dịch vụ (service boundaries).
- Tính năng Audit trong tương lai (từ A3-S1) đã được đại diện dưới dạng cổng mở rộng tùy chọn (optional extension port).
- Thiết kế bám sát phạm vi MVP đồng thời vẫn giữ được khả năng chuyển đổi (migration path) dễ dàng cho Storage và Audit sau này.
