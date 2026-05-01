# Kế hoạch Thiết kế Chức năng (Functional Design Plan) - Unit 5 (u5-admin-attendance)

## Unit: u5-admin-attendance

## Stage: Functional Design

## Trạng thái: Đang thực thi

## Danh sách Kiểm tra (Checklist)

- [x] Đọc unit definition từ unit-of-work.md
- [x] Đọc assigned stories từ unit-of-work-story-map.md
- [x] Phân tích ngữ cảnh và ranh giới của unit
- [x] Tạo kế hoạch thiết kế chức năng
- [x] Phân tích câu hỏi làm rõ (không có ambiguity — context đủ rõ từ U3/U4)
- [x] Tạo domain-entities.md
- [x] Tạo business-logic-model.md
- [x] Tạo business-rules.md
- [x] Tạo frontend-components.md

## Phạm vi Câu chuyện (Story Scope)

| Story ID | Mô tả                                          | Độ ưu tiên |
| -------- | ---------------------------------------------- | ---------- |
| A2-S1    | Xem danh sách chấm công toàn bộ nhân viên      | Must       |
| A2-S2    | Lọc theo nhân viên và khoảng ngày              | Must       |
| A2-S3    | Xem ảnh bằng chứng của lượt check in/check out | Must       |
| A2-S4    | Chỉnh sửa giờ check in/check out               | Must       |
| A2-E1    | Xử lý lỗi cập nhật dữ liệu không hợp lệ        | Must       |

## Các Quyết định Thiết kế

1. **Module Backend**: Tạo module mới `admin-attendance` tách riêng với `attendance`.
2. **Route prefix**: `GET /admin/attendance`, `PATCH /admin/attendance/:sessionId` — bảo vệ bởi AdminGuard.
3. **Constraint validation**: `checkin_time < checkout_time` bắt buộc khi chỉnh sửa.
4. **Audit hook**: Thêm port/hook để hỗ trợ Audit trail sau này (A3-S1 future-ready).
5. **Phân trang**: Giống U4, `page=1`, `limit=20` (admin cần xem nhiều hơn nhân viên).
6. **Ảnh bằng chứng**: Trả URL ảnh trong API response, frontend hiển thị trong modal.
