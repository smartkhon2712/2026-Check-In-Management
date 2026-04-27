# Infrastructure Design Plan - Unit 2 (Quản lý Người dùng)

## Infrastructure Design Goals

- [ ] Lập bản đồ các thành phần logic sang cơ sở hạ tầng (Database, Backend, Frontend).
- [ ] Xác định hạ tầng lưu trữ trạng thái cho Rate Limiting.
- [ ] Đảm bảo hạ tầng hỗ trợ mô hình triển khai của U1 và U2 đồng nhất.

## Clarification Questions

**Câu hỏi 1: Lưu trữ trạng thái Rate Limiting (Compute/Storage Infrastructure)**
Throttler cho Rate Limiting của U2 có thể lưu trữ trạng thái (số lần gọi, thời gian block) ngay trong bộ nhớ RAM (In-Memory) của Backend NestJS (dễ cài đặt, phù hợp MVP nếu chạy 1 instance). Tuy nhiên, nếu Backend chạy đa tiến trình/đa máy chủ (Clustering/Load Balancing), chúng ta cần dùng Redis. Bạn chọn In-Memory cho MVP hay tích hợp sẵn Redis luôn?
[Answer]: Redis

**Câu hỏi 2: Cấu trúc Triển khai (Deployment Architecture)**
Frontend và Backend của U2 (Quản lý User) sẽ tiếp tục được triển khai như các module con trong cùng một máy chủ Next.js và NestJS của U1 (Monorepo/Monolith deployment) thay vì tách ra làm Microservices độc lập, đúng không?
[Answer]: Cùng một máy chủ Next.js và NestJS của U1
