# Kế hoạch Phân chia Đơn vị Công việc (Unit of Work Plan)

## Quyết định Quy hoạch (Planning Decisions)

- **Chiến lược gom nhóm story**: Dựa trên luồng nghiệp vụ (Business-flow) với các ranh giới module rõ ràng.
- **Mô hình phụ thuộc**: Giao tiếp API/service đồng bộ; chia sẻ chung cấu trúc dữ liệu và lưu trữ.
- **Sự phân công theo team**: Mỗi đơn vị công việc bao gồm cả lát cắt backend và frontend.
- **Cân nhắc kỹ thuật**: Giữ các module có khả năng triển khai độc lập về mặt logic trong cùng một monorepo (hoặc repo tách biệt FE/BE) ở giai đoạn MVP.
- **Sự liên kết với nghiệp vụ**: Xác thực chung (Auth) -> Quản lý Nhân viên (Users) -> Chấm công (Attendance Execution) -> Lịch sử Chấm công (Attendance History) -> Quản lý Chấm công Hệ thống (Admin Attendance).
- **Tổ chức mã nguồn (Greenfield)**: Chia thư mục frontend và backend với các module nghiệp vụ tương ứng cho mỗi đơn vị công việc.

## Danh sách Kiểm tra - Phần 1 (Planning Checklist)

- [x] Định nghĩa chiến lược phân rã (Decomposition strategy)
- [x] Định nghĩa phạm vi tài liệu bắt buộc cho từng unit
- [x] Xác nhận ranh giới và mô hình sở hữu của từng unit
- [x] Giải quyết các vấn đề chưa rõ ràng bằng các cấu hình mặc định đã phê duyệt
- [x] Ghi nhận sự đồng ý của người dùng để tiếp tục quá trình lên kế hoạch và tạo tài liệu
- [x] Đánh dấu hoàn thành bước Units Planning trong file state

## Định nghĩa Đơn vị Công việc (Unit Definitions)

*(Ghi chú: Thứ tự thực hiện phản ánh sự phụ thuộc logic - tính năng Quản lý người dùng phải đi trước tính năng Chấm công do không có chức năng Đăng ký tài khoản)*

- **Unit U1**: Xác thực & Phiên đăng nhập (Core/Chung) -> Tương ứng Epic 1
- **Unit U2**: Quản lý tài khoản nhân viên (dành cho Admin, phụ thuộc vào U1) -> Tương ứng Epic 2
- **Unit U3**: Check in/Check out (dành cho Employee, phụ thuộc vào U2) -> Tương ứng Epic 3
- **Unit U4**: Lịch sử chấm công cá nhân (dành cho Employee, phụ thuộc vào U3) -> Tương ứng Epic 4
- **Unit U5**: Quản lý chấm công toàn hệ thống (dành cho Admin, phụ thuộc vào U3) -> Tương ứng Epic 5
- *(Ghi chú: Epic 6 - Nhật ký Audit là Future-ready/Non-MVP nên chưa đưa vào Unit Plan ở giai đoạn này)*

## Danh sách Kiểm tra - Phần 2 (Generation Checklist)

- [x] Tạo file `unit-of-work.md`
- [x] Tạo file `unit-of-work-dependency.md`
- [x] Tạo file `unit-of-work-story-map.md`
- [x] Xác nhận tất cả user stories đều đã được gán vào các unit tương ứng
- [x] Kiểm tra chuỗi phụ thuộc và thứ tự build
- [x] Chuẩn bị bàn giao sang giai đoạn XÂY DỰNG (CONSTRUCTION)
