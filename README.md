# Check In Management

Tai lieu nay huong dan chay nhanh backend, frontend va database PostgreSQL bang Docker cho trang thai hien tai cua du an.

## 1. Yeu cau moi truong

- Node.js 20+
- Yarn 1.x
- Docker Desktop

## 2. Cai dependencies

### Backend

```powershell
cd backend
yarn
```

### Frontend

```powershell
cd frontend
yarn
```

## 3. Database PostgreSQL bang Docker

Du an cung cap san file `docker-compose.yml` o thu muc goc. Migration SQL nam tai `backend/prisma/migrations/` se duoc tu dong chay khi container khoi dong lan dau.

### Khoi dong PostgreSQL

```powershell
docker compose up -d
```

### Kiem tra container san sang

```powershell
docker compose ps
```

Container se o trang thai `healthy` khi PostgreSQL da san sang nhan ket noi.

### Tao file `.env` cho backend

Copy file mau va dien cac bien bi thieu:

```powershell
cp backend/.env.u1-auth.example backend/.env
```

Them vao `backend/.env`:

```env
DATABASE_URL=postgresql://checkin:checkin123@localhost:5432/checkin_db?schema=public
```

### Dung database

```powershell
# Dung giu nguyen data
docker compose stop

# Dung va xoa container (giu volume data)
docker compose down

# Dung va xoa ca data
docker compose down -v
```

## 4. Chay backend

```powershell
cd backend
yarn dev
# Server chay tren http://localhost:4000
```

Neu co process khac dang chiem port 4000, truyen bien moi truong:

```powershell
$env:PORT=4001; yarn dev
```

## 5. Seed tai khoan admin mac dinh

Backend U1 auth hien tai su dung in-memory repository va tu dong seed 2 tai khoan khi khoi dong:

- Admin:
  - username: `admin`
  - phone: `0900000001`
  - password: `Admin@123`
- Employee:
  - username: `employee1`
  - phone: `0900000002`
  - password: `Employee@123`

Co the tuy chinh thong tin seed qua bien moi truong trong `backend/.env`:

```env
AUTH_SEED_ADMIN_ID=user-001
AUTH_SEED_ADMIN_USERNAME=admin
AUTH_SEED_ADMIN_PHONE=0900000001
AUTH_SEED_ADMIN_PASSWORD=Admin@123
AUTH_SEED_EMPLOYEE_ID=user-002
AUTH_SEED_EMPLOYEE_USERNAME=employee1
AUTH_SEED_EMPLOYEE_PHONE=0900000002
AUTH_SEED_EMPLOYEE_PASSWORD=Employee@123
```

Neu ban thay doi bien moi truong, hay restart backend de ap dung.

## 6. Chay frontend

```powershell
cd frontend
yarn dev
# Server chay tren http://localhost:3000 (tu dong tang len 3001 neu 3000 ban)
```

## 7. Lenh dung database

```powershell
docker stop checkin-postgres
docker rm checkin-postgres
```
