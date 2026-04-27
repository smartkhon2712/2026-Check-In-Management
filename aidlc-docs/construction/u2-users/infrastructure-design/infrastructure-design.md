# Thiết kế Cơ sở Hạ tầng (Infrastructure Design) - U2 Users

## 1. Môi trường Triển khai (Deployment Environment)
- **Kiến trúc**: Monolith / Monorepo (Tiếp nối U1).
- **Backend**: NestJS Service.
- **Frontend**: Next.js App.
- **Database**: PostgreSQL.
- **Thành phần Mới (Mở rộng từ U1)**: **Redis** (dành cho lưu trữ trạng thái Rate Limiting).

## 2. Dịch vụ Hạ tầng (Infrastructure Services)

### 2.1 Compute Services
- Backend chạy dưới dạng tiến trình Node.js (NestJS).
- Frontend chạy dưới dạng tiến trình Node.js (Next.js Server) phục vụ SSR/RSC.
- *Không yêu cầu thêm compute service độc lập cho U2.*

### 2.2 Storage & Database Services
- **Relational Database**: PostgreSQL. Cập nhật schema `User` trực tiếp trên database đã có của U1.
- **In-Memory Datastore**: **Redis**. Sử dụng để lưu trữ các bộ đếm (counters) cho Rate Limiting của `ThrottlerModule`, nhằm hỗ trợ việc mở rộng Backend ra đa tiến trình (clustering) một cách liền mạch.

### 2.3 Networking
- Không thay đổi so với U1. Các request sẽ qua Reverse Proxy hoặc Load Balancer (nếu có) trước khi vào Backend/Frontend. Redis chỉ được cấp phép giao tiếp nội bộ trong mạng (Internal Network).
