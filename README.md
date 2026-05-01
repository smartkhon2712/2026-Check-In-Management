# Check In Management

He thong quan ly cham cong nhan vien bao gom: dang nhap, cham cong, lich su cham cong va quan ly he thong cho admin.

## Stack

| Layer              | Tech                                |
| ------------------ | ----------------------------------- |
| Backend            | NestJS 11, TypeScript, Prisma ORM   |
| Frontend           | Next.js 14 (App Router), TypeScript |
| Database           | PostgreSQL 16                       |
| Cache / Rate-limit | Redis 7                             |
| Auth               | JWT (access token + refresh token)  |

---

## 1. Yeu cau moi truong

- Node.js 20+
- Yarn 1.x
- Docker Desktop

---

## 2. Cai dat nhanh (lan dau)

```powershell
# 1. Khoi dong PostgreSQL + Redis
docker compose up -d

# 2. Cai dependencies
cd backend && yarn
cd ../frontend && yarn

# 3. Tao file .env cho backend
cd ../backend
cp .env.example .env
```

Them vao `backend/.env`:

```env
DATABASE_URL=postgresql://checkin:checkin123@localhost:5432/checkin_db?schema=public
JWT_ACCESS_SECRET=change_me_access
JWT_REFRESH_SECRET=change_me_refresh
REDIS_HOST=localhost
REDIS_PORT=6379
PORT=4000
```

```powershell
# 4. Chay migration
npx prisma migrate deploy

# 5. Khoi dong backend
yarn dev   # http://localhost:4000

# 6. Khoi dong frontend (terminal moi)
cd ../frontend
yarn dev   # http://localhost:3000
```

---

## 3. Dich vu Docker

File `docker-compose.yml` khoi dong 2 container:

| Container          | Image          | Port |
| ------------------ | -------------- | ---- |
| `checkin-postgres` | postgres:16    | 5432 |
| `checkin-redis`    | redis:7-alpine | 6379 |

```powershell
# Khoi dong
docker compose up -d

# Kiem tra trang thai (cho den khi healthy)
docker compose ps

# Dung giu data
docker compose stop

# Dung va xoa container (giu volume)
docker compose down

# Xoa ca data
docker compose down -v
```

---

## 4. Bien moi truong backend (day du)

| Bien                    | Mo ta                      | Mac dinh     |
| ----------------------- | -------------------------- | ------------ |
| `DATABASE_URL`          | Chuoi ket noi PostgreSQL   | _(bat buoc)_ |
| `JWT_ACCESS_SECRET`     | Secret cho access token    | _(bat buoc)_ |
| `JWT_REFRESH_SECRET`    | Secret cho refresh token   | _(bat buoc)_ |
| `REDIS_HOST`            | Host Redis                 | `localhost`  |
| `REDIS_PORT`            | Port Redis                 | `6379`       |
| `PORT`                  | Port backend               | `4000`       |
| `USE_LOCAL_STORAGE`     | Dung local disk thay vi S3 | `true`       |
| `AWS_ACCESS_KEY_ID`     | (Tuy chon) AWS S3          | —            |
| `AWS_SECRET_ACCESS_KEY` | (Tuy chon) AWS S3          | —            |
| `AWS_REGION`            | (Tuy chon) AWS region      | —            |
| `AWS_S3_BUCKET_NAME`    | (Tuy chon) S3 bucket       | —            |

---

## 5. Tai khoan mac dinh (tu dong seed khi khoi dong)

| Role     | Username    | Phone        | Password       |
| -------- | ----------- | ------------ | -------------- |
| Admin    | `admin`     | `0900000001` | `Admin@123`    |
| Employee | `employee1` | `0900000002` | `Employee@123` |

---

## 6. API Endpoints

### Auth (`/auth`)

| Method | Path                    | Mo ta                                    |
| ------ | ----------------------- | ---------------------------------------- |
| POST   | `/auth/login`           | Dang nhap, tra ve access + refresh token |
| POST   | `/auth/refresh`         | Lam moi access token bang refresh token  |
| POST   | `/auth/logout`          | Huy refresh token                        |
| PATCH  | `/auth/change-password` | Doi mat khau (yeu cau dang nhap)         |

### Users (`/users`) — admin only

| Method | Path         | Mo ta                                         |
| ------ | ------------ | --------------------------------------------- |
| GET    | `/users`     | Danh sach nhan vien (co phan trang, tim kiem) |
| POST   | `/users`     | Tao nhan vien moi                             |
| PATCH  | `/users/:id` | Cap nhat thong tin nhan vien                  |
| DELETE | `/users/:id` | Xoa mem nhan vien                             |

### Attendance (`/attendance`) — employee

| Method | Path                   | Mo ta                                  |
| ------ | ---------------------- | -------------------------------------- |
| GET    | `/attendance/status`   | Trang thai cham cong hien tai          |
| POST   | `/attendance/checkin`  | Check-in (vi tri + anh tuy chon)       |
| POST   | `/attendance/checkout` | Check-out (vi tri + anh tuy chon)      |
| GET    | `/attendance/history`  | Lich su cham cong ca nhan (phan trang) |

### Admin Attendance (`/admin/attendance`) — admin only

| Method | Path                           | Mo ta                                                       |
| ------ | ------------------------------ | ----------------------------------------------------------- |
| GET    | `/admin/attendance`            | Danh sach tat ca phien cham cong (loc theo nhan vien, ngay) |
| PATCH  | `/admin/attendance/:sessionId` | Chinh sua gio check-in / check-out                          |

---

## 7. Frontend — Trang chu

| URL                 | Role     | Mo ta                      |
| ------------------- | -------- | -------------------------- |
| `/`                 | All      | Trang dang nhap            |
| `/dashboard`        | Employee | Trang chu / nut cham cong  |
| `/attendance`       | Employee | Lich su cham cong ca nhan  |
| `/change-password`  | All      | Doi mat khau               |
| `/admin/users`      | Admin    | Quan ly nhan vien          |
| `/admin/attendance` | Admin    | Quan ly cham cong he thong |

---

## 8. Chay tests

### Backend unit tests

```powershell
cd backend

# Tung unit
npx tsx --test ./tests/auth/auth.service.test.ts
npx tsx --test ./tests/users/users.service.test.ts
npx tsx --test ./tests/attendance/attendance.service.test.ts
npx tsx --test ./tests/admin-attendance/admin-attendance.service.test.ts

# Tat ca
npx tsx --test ./tests/**/*.test.ts
```

### Frontend unit tests

```powershell
cd frontend
npx tsx ./tests/auth/login-form.test.tsx
npx tsx ./tests/auth/change-password-form.test.tsx
npx tsx ./tests/attendance/attendance-history.test.ts
npx tsx ./tests/attendance/admin-attendance.test.ts
```

---

## 9. Build production

```powershell
# Backend
cd backend && yarn build   # -> dist/

# Frontend
cd frontend && yarn build  # -> .next/
```

---

## 10. Xu ly loi thuong gap

| Loi                      | Nguyen nhan           | Giai phap                             |
| ------------------------ | --------------------- | ------------------------------------- |
| Port 4000 ban            | Process khac          | `$env:PORT=4001; yarn dev`            |
| Prisma drift             | Schema lech migration | `npx prisma migrate reset` (dev only) |
| Redis connection refused | Redis chua chay       | `docker compose up -d`                |
| 401 Unauthorized         | Token het han         | Goi `/auth/refresh` de lay token moi  |
