# Code Generation Summary - Unit 3 (u3-attendance)

## Backend Modifications
- **Prisma Schema**: Added `AttendanceRecord` and `AttendanceSession` models in `backend/prisma/schema.prisma` to track session integrity.
- **Storage Module**: Created `backend/src/common/storage.module.ts` and `storage.service.ts` to support AWS S3 uploads with a local fallback using `fs` and `multer`.
- **Attendance Module**: Created `backend/src/attendance` with `attendance.controller.ts`, `attendance.service.ts`, and `attendance.module.ts`. This module exposes endpoints `/status`, `/check-in`, and `/check-out` protected by `AccessTokenGuard`. It uses `FileInterceptor` to process multipart form-data.
- **App Module**: Imported `AttendanceModule` into `backend/src/app.module.ts`.

## Frontend Modifications
- **Custom Hooks**: Created `frontend/src/hooks/useLocation.ts` to seamlessly manage HTML5 Geolocation API state.
- **Components**: Created `frontend/src/components/attendance/CameraCapture.tsx` using `lucide-react`, which accesses the camera stream via WebRTC, draws the image to a `<canvas>`, and converts it into a compressed `.webp` Blob.
- **Services**: Created `frontend/src/services/attendance.service.ts` to encapsulate the API calls using Axios.
- **Pages**: Created `frontend/src/app/attendance/page.tsx` as the main interface for employees to view their status and submit check-in/check-out.
- **Dashboard**: Updated `frontend/src/app/dashboard/page.tsx` to add a "Chấm công" card redirecting users to the new attendance page.

## Automation & NFR Features
- All generated code respects the constraints of < 1MB image uploads.
- The UI contains `data-testid` properties (e.g., `attendance-submit-button`) to support integration tests.
- Fallback gracefully handles situations when AWS S3 is down by returning `null` photoUrl without throwing fatal errors.
