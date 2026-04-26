# Các Hiện vật Triển khai (Deployment Artifacts) - u1-auth

Các tệp hiện vật đã tạo:

- `backend/.env.u1-auth.example`
- `frontend/.env.u1-auth.example`
- `backend/prisma/migrations/20260426112000_create_refresh_sessions/migration.sql`

Hướng dẫn cấu hình runtime:

- Thiết lập các JWT secrets và giá trị thời gian sống (TTL) trong file env của backend.
- Cấu hình khung thời gian/giới hạn (window/limits) cho bộ điều tiết lưu lượng auth (throttling) tùy theo từng môi trường.
- Đảm bảo biến `API_BASE_URL` trỏ frontend đúng vào điểm cuối cổng vào (ingress endpoint) của backend.
