# Infrastructure Design Plan - Unit 3 (u3-attendance)

## Mục tiêu (Objectives)

Ánh xạ các thành phần logic của chức năng Chấm công (Storage Provider, Database, Application Server) xuống hạ tầng thực tế trên nền tảng AWS (như đã quy định trong tech.md).

## Các bước thực hiện (Execution Steps)

- [ ] Xác định cấu hình hạ tầng tính toán (Compute) cho Backend và Frontend trên AWS EC2.
- [ ] Xác định cấu hình lưu trữ ảnh (Storage) trên AWS S3.
- [ ] Xác định cấu hình cơ sở dữ liệu (Database) trên AWS RDS.
- [ ] Thu thập câu trả lời cho các câu hỏi làm rõ (Clarification Questions).
- [ ] Tạo tài liệu `infrastructure-design.md` và `deployment-architecture.md`.

## Các câu hỏi làm rõ (Clarification Questions)

**DIRECTIVE**: Vui lòng trả lời các câu hỏi sau để làm rõ các chi tiết về cấu hình hạ tầng cho hệ thống.

**Câu 1: Về hạ tầng Mạng & Compute (Networking & Compute)**
Với quy mô < 100 người dùng đồng thời và chạy trên AWS EC2, kiến trúc mạng phía trước EC2 nên như thế nào?
A) Tiết kiệm chi phí (MVP): Không dùng Load Balancer, gán thẳng Elastic IP cho EC2 và dùng Nginx/Caddy làm Reverse Proxy bên trong EC2 để xử lý HTTPS.
B) Tiêu chuẩn: Dùng AWS Application Load Balancer (ALB) đứng trước EC2 để quản lý chứng chỉ SSL/TLS (ACM) và chuẩn bị cho việc Scale-out sau này.
C) Khác (Vui lòng giải thích).
[Answer]: A

**Câu 2: Về cấu hình lưu trữ AWS S3 (Storage Infrastructure)**
Bucket S3 lưu trữ ảnh bằng chứng chấm công sẽ có chính sách truy cập (Access Policy) như thế nào?
A) Private Bucket: Ảnh không được truy cập công khai. Khi Admin/User muốn xem ảnh trên Frontend, Backend sẽ generate một Pre-signed URL có thời hạn (vd: 5 phút) để trình duyệt load ảnh.
B) Public Read Bucket: Bất kỳ ai có đường dẫn URL đều xem được ảnh (Không bảo mật bằng, nhưng triển khai dễ hơn).
C) Khác (Vui lòng giải thích).
[Answer]: B
