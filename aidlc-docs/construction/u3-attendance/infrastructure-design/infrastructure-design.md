# Infrastructure Design - Unit 3 (u3-attendance)

## 1. Môi trường Tính toán (Compute Infrastructure)
- **AWS EC2**: Dùng một instance EC2 chung để chạy cả Frontend (Next.js) và Backend (NestJS). Với quy mô tải nhỏ, cấu hình t3.micro hoặc t3.small là đủ để xử lý.
- **Mạng (Networking)**:
  - Cấp phát một **Elastic IP** cho instance EC2.
  - Sử dụng **Nginx** (hoặc Caddy) chạy trên EC2 làm Reverse Proxy để điều hướng request tới Frontend (port 3000) và Backend (port 4000).
  - Cấu hình Let's Encrypt hoặc tương đương ngay tại Nginx để cung cấp chứng chỉ SSL/HTTPS. Không sử dụng Application Load Balancer (ALB) để tiết kiệm chi phí cho giai đoạn MVP.

## 2. Môi trường Lưu trữ (Storage Infrastructure)
- **Cơ sở dữ liệu**: AWS RDS (PostgreSQL). Kết nối từ backend NestJS bằng biến môi trường `DATABASE_URL`. Không yêu cầu Replica.
- **Lưu trữ Ảnh (Image Storage)**:
  - **Dịch vụ**: AWS S3.
  - **Bucket Policy**: Public Read Bucket. Bất kỳ request nào có URL của đối tượng (Object) đều có thể tải và xem ảnh. Lợi ích là Frontend không cần gọi Backend để sinh Pre-signed URL mỗi khi xem ảnh.
  - **Vòng đời (Lifecycle)**: Lưu trữ vĩnh viễn không tự động xóa.
  - **Tích hợp Backend**: EC2 instance cần được gán IAM Role có quyền `s3:PutObject` vào bucket tương ứng.
