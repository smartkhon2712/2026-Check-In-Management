# Tech Stack Decisions - Unit 3 (u3-attendance)

## 1. Backend
- **Framework:** NestJS
- **Xử lý Upload (Upload Handling):** Thư viện `multer` (được tích hợp sẵn trong NestJS).
- **Storage Service:** 
  - Môi trường Dev/Local: Lưu ảnh vào thư mục cục bộ (Local Disk) thông qua module tĩnh (ServeStaticModule) hoặc đường dẫn thư mục công khai.
  - Môi trường Production: Tích hợp AWS S3 (Sử dụng AWS SDK cho Node.js).
- **ORM:** Prisma Client (ghi nhận các thực thể AttendanceRecord, AttendanceSession).

## 2. Frontend
- **Framework:** Next.js (App Router)
- **Chụp và Nén ảnh:** HTML5 `<canvas>` API và `HTMLVideoElement` để truy cập luồng camera, render ra canvas và sử dụng `toBlob()` hoặc `toDataURL()` định dạng WEBP/JPEG với chất lượng được nén (ví dụ `0.7` hoặc `0.8`) để đảm bảo dung lượng file tạo ra < 1MB.
- **Định vị GPS:** Geolocation API tích hợp sẵn trong trình duyệt (`navigator.geolocation.getCurrentPosition`).
- **Giao tiếp API:** `axios` kết hợp `FormData` để gửi ảnh định dạng File/Blob cùng với các trường chuỗi (latitude, longitude).

## 3. Kiến trúc Triển khai (Deployment Architecture)
- Do lượng truy cập đồng thời dưới 100 users, không cần thay đổi kiến trúc so với Unit 1, Unit 2 (Vẫn chạy 1 instance NestJS trên AWS EC2, kết nối DB RDS PostgreSQL).
- AWS S3 Standard Storage (Không áp dụng vòng đời tự động xóa do yêu cầu lưu trữ vĩnh viễn).
