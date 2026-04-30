# Tech Stack

## 1. Frontend (Next.js)

### Framework

- Next.js (App Router) - v16.2+

### Thư viện chính

- React - v19+
- TypeScript
- Tailwind CSS v4 (Styling)
- Shadcn/UI (Component collection)
- Lucide React (Icons)
- React Hook Form (Form handling)
- Zod (Validation)
- Axios (HTTP Client)
- Zustand (State Management)

### Tính năng

- SSR/CSR
- Authentication flow
- Geolocation API
- Upload image

---

## 2. Backend (NestJS)

### Framework

- NestJS - v11+

### Thư viện chính

- JWT (Authentication)
- bcrypt (Hash password)
- multer (Upload ảnh)
- cors
- dotenv
- class-validator & class-transformer
- @nestjs/throttler (Rate limiting)
- ioredis (Redis client)
- date-fns (Date manipulation)
- uuid

### Database

- PostgreSQL (Primary)
- SQLite (Local development/testing)

### ORM

- Prisma

---

## 3. Storage

- Local cho phát triển
- AWS S3 cho production (Lưu ảnh check in/check out)

---

## 4. Infrastructure & Caching

- **Redis**: Sử dụng cho throttling/rate limiting và caching.
- **Docker**: Sử dụng docker-compose cho Postgres và Redis ở môi trường local.

---

## 5. Authentication

- JWT Access Token
- Refresh Token

---

## 6. Deployment

### Frontend

- AWS EC2

### Backend

- AWS EC2

### Database

- Docker local cho phát triển
- AWS RDS cho production

---

## 7. Dev Tools

- ESLint
- Prettier
- tsx (Runtime cho testing/scripts)
