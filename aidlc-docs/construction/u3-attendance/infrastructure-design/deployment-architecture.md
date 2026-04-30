# Deployment Architecture - Unit 3 (u3-attendance)

## 1. Sơ đồ Triển khai Logic

```text
[User Device / Browser] 
    |
    | (HTTPS over Internet)
    v
[ AWS Elastic IP ] --> (Port 443)
    |
    v
+----------------------- AWS EC2 Instance -----------------------+
|  [ Nginx / Reverse Proxy (SSL Termination) ]                   |
|       |                                |                       |
|   (Routing)                        (Routing)                   |
|       |                                |                       |
|       v                                v                       |
|  [ Next.js Node Process ]     [ NestJS Node Process ]          |
|    (Port 3000)                    (Port 4000)                  |
|                                        |                       |
+----------------------------------------|-----------------------+
                                         |
                       +-----------------+-----------------+
                       |                                   |
                       v                                   v
             [ AWS RDS PostgreSQL ]                  [ AWS S3 Bucket ]
               (Port 5432)                        (Public Read Policy)
```

## 2. Ghi chú Bảo mật và Mạng
- **Security Groups**:
  - EC2: Mở port 80 (HTTP) và 443 (HTTPS) ra Internet. (Mở port 22 giới hạn IP tĩnh cho SSH).
  - RDS: Mở port 5432 chỉ cho phép Security Group của EC2 truy cập vào.
- **IAM Roles**:
  - Gắn IAM Instance Profile cho EC2 với quyền `AmazonS3FullAccess` (hoặc cấu hình Custom Policy chỉ cho phép `PutObject` vào bucket `checkin-images-bucket`).

## 3. Quy trình Triển khai (CI/CD)
- Mã nguồn backend và frontend được clone/pull trực tiếp về EC2 và build thông qua script (`npm run build`).
- Process Manager (như `pm2`) được dùng để duy trì tiến trình Node.js chạy ngầm liên tục và tự động restart khi sập.
