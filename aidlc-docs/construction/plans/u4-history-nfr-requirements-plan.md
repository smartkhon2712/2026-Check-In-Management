# Unit 4 - NFR Requirements Plan (u4-history)

## Mục tiêu (Objectives)

Xác định các yêu cầu phi chức năng (NFR) và quyết định công nghệ cho Unit 4 (Lịch sử Chấm công).

## Các bước thực hiện (Execution Steps)

- [x] Phân tích Functional Design của U4
- [x] Đánh giá yêu cầu hiệu suất cho query lịch sử
- [x] Đánh giá yêu cầu bảo mật (read-only, employee-scoped)
- [x] Quyết định tech stack (tái sử dụng từ U3)
- [x] Tạo tài liệu nfr-requirements.md và tech-stack-decisions.md

## Câu hỏi làm rõ (Clarification Questions)

**Câu 1: Kích thước phân trang mặc định**
A) 10 items/trang (cân bằng giữa UX và hiệu suất).
B) 20 items/trang.
C) Khác.
[Answer]: A

**Câu 2: Caching**
Có cần cache kết quả truy vấn lịch sử không?
A) Không cần cache (dữ liệu thay đổi theo thời gian thực, lượng truy cập thấp < 100 users).
B) Cache tại Redis (cache-aside pattern).
[Answer]: A
