# Build Instructions — All Units (U1–U5)

## Prerequisites

- **Node.js**: v20+
- **Yarn**: v1.x
- **Docker Desktop**: running (for PostgreSQL)
- **Environment Variables** (backend `.env`):
  ```
  DATABASE_URL=postgresql://checkin:checkin123@localhost:5432/checkin_db?schema=public
  JWT_ACCESS_SECRET=<secret>
  JWT_REFRESH_SECRET=<secret>
  PORT=4000
  ```
  Optional (S3 photo upload):
  ```
  AWS_ACCESS_KEY_ID=...
  AWS_SECRET_ACCESS_KEY=...
  AWS_REGION=ap-southeast-1
  AWS_S3_BUCKET_NAME=...
  USE_LOCAL_STORAGE=true   # set true to use local disk fallback
  ```

---

## Build Steps

### 1. Start Database

```powershell
docker compose up -d
docker compose ps   # wait until status = healthy
```

### 2. Install Dependencies

```powershell
cd backend
yarn

cd ../frontend
yarn
```

### 3. Configure Backend Environment

```powershell
cd backend
cp .env.example .env   # then fill in DATABASE_URL and JWT secrets
```

### 4. Run Database Migration

```powershell
cd backend
npx prisma migrate deploy
npx prisma generate
```

### 5. Build Backend (TypeScript → dist/)

```powershell
cd backend
yarn build    # runs: tsc
```

Expected output:

- No TypeScript errors
- `backend/dist/` directory created with compiled JS files

### 6. Build Frontend (Next.js static build)

```powershell
cd frontend
yarn build    # runs: next build
```

Expected output:

- `frontend/.next/` directory created
- All pages compiled and statically optimised
- No TypeScript / ESLint errors

---

## Verify Build Success

| Check             | Command                            | Expected             |
| ----------------- | ---------------------------------- | -------------------- |
| Backend compiled  | `ls backend/dist/`                 | `main.js` present    |
| Frontend compiled | `ls frontend/.next/`               | build output present |
| DB connection     | `cd backend && npx prisma db pull` | schema echoed        |

---

## Troubleshooting

### TypeScript compilation errors

```powershell
cd backend && tsc --noEmit   # shows all type errors
```

### Prisma drift error

```powershell
cd backend
npx prisma migrate reset   # DEV ONLY — resets + re-migrates
```

### Port already in use

```powershell
# Backend on alternate port
$env:PORT=4001; yarn dev

# Frontend auto-increments (3000 → 3001)
```

### Missing modules

```powershell
cd backend && yarn
cd ../frontend && yarn
```
