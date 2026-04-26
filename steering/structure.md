# Project Structure

## 1. Tổng quan

Monorepo hoặc tách riêng:

- `frontend/`
- `backend/`

---

## 2. Frontend Structure (Next.js)

```text
frontend/
├── app/
│   ├── login/
│   ├── dashboard/
│   ├── attendance/
│   └── admin/
├── components/
├── services/
├── hooks/
├── store/
├── utils/
├── styles/
└── public/
```

---

## 3. Backend Structure (NestJS)

```text
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   └── attendance/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   └── main.ts
├── prisma/
│   └── schema.prisma
```

---

## 4. API Design

### Auth

- `POST /auth/login`
  - Payload: `loginId` (phone hoặc username), `password`
- `POST /auth/change-password`
- `POST /auth/refresh-token`
- `POST /auth/logout`

### Users

- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

### Attendance

- `POST /attendance/checkin`
- `POST /attendance/checkout`
- `GET /attendance/history`

### Admin Attendance

- `GET /admin/attendance`
  - Query params: `employeeId`, `fromDate`, `toDate`
- `PUT /admin/attendance/:id`

---

## 5. CI/CD

### GitHub

- Sử dụng GitHub Actions

### Pipeline

1. Push code
2. Run test
3. Build project
4. Build Docker image
5. Push image lên registry

---

## 6. Docker

### Frontend

- Dockerfile build Next.js app

### Backend

- Dockerfile chạy NestJS server

### Docker Compose

- Database

---

## 7. AWS Deployment

### Services

- EC2 (frontend)
- EC2 (backend)
- S3 (image storage)
- RDS (database)

---

## 8. Environment Variables

### Backend

- `DB_URL`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_REFRESH_EXPIRES_IN`
- `AWS_ACCESS_KEY`
- `AWS_SECRET_KEY`

### Frontend

- `API_BASE_URL`
