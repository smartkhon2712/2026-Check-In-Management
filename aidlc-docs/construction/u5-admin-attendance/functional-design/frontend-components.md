# Frontend Components - Unit 5 (u5-admin-attendance)

## 1. Cây Component (Component Hierarchy)

```
AdminAttendancePage (app/(admin)/admin/attendance/page.tsx)
├── AdminAttendanceFilter (components/admin-attendance/AdminAttendanceFilter.tsx)
│   ├── EmployeeSelect (shadcn/ui Select — danh sách nhân viên)
│   ├── Input [startDate] (shadcn/ui Input, type="date")
│   ├── Input [endDate] (shadcn/ui Input, type="date")
│   └── Button [Tìm kiếm / Search]
├── AdminAttendanceTable (components/admin-attendance/AdminAttendanceTable.tsx)
│   ├── AdminAttendanceRow[] (components/admin-attendance/AdminAttendanceRow.tsx)
│   │   ├── Cột Nhân viên (username + fullName)
│   │   ├── Cột Ngày (DD/MM/YYYY)
│   │   ├── Cột Giờ Check-in
│   │   ├── Cột Giờ Check-out (hoặc "—" nếu OPEN)
│   │   ├── Badge Trạng thái (OPEN / COMPLETED)
│   │   ├── Button [Xem ảnh] → mở PhotoViewerModal
│   │   └── Button [Sửa giờ] → mở EditTimestampModal
│   └── EmptyState (khi không có dữ liệu)
├── PhotoViewerModal (components/admin-attendance/PhotoViewerModal.tsx)
│   ├── Ảnh Check-in (img hoặc placeholder)
│   └── Ảnh Check-out (img hoặc placeholder)
├── EditTimestampModal (components/admin-attendance/EditTimestampModal.tsx)
│   ├── Input [checkinTime] (datetime-local)
│   ├── Input [checkoutTime] (datetime-local, disabled nếu OPEN)
│   ├── Button [Lưu / Save]
│   └── Button [Hủy / Cancel]
└── PaginationControls (components/admin-attendance/PaginationControls.tsx)
    ├── Button [Trang trước]
    ├── Hiển thị "Trang X / Y"
    └── Button [Trang sau]
```

## 2. Props và State (Props & State Definitions)

### AdminAttendancePage

- **State**:
  - `sessions: AdminAttendanceItem[]` — Danh sách kết quả
  - `employees: EmployeeOption[]` — Danh sách nhân viên (dùng cho filter Select)
  - `loading: boolean`
  - `error: string | null`
  - `currentPage: number` (mặc định: 1)
  - `totalPages: number`
  - `filterEmployeeId: string` — ID nhân viên đang lọc (rỗng = tất cả)
  - `startDate: string` — YYYY-MM-DD hoặc rỗng
  - `endDate: string` — YYYY-MM-DD hoặc rỗng
  - `selectedSession: AdminAttendanceItem | null` — Session đang xem ảnh hoặc chỉnh sửa
  - `modalMode: 'photo' | 'edit' | null`
- **Effect**: Gọi API lấy danh sách khi `currentPage`, `filterEmployeeId`, `startDate`, `endDate` thay đổi.
- **Effect**: Gọi API lấy danh sách nhân viên 1 lần khi mount (để populate EmployeeSelect).

### AdminAttendanceFilter

- **Props**: `employees`, `filterEmployeeId`, `startDate`, `endDate`, `onSearch(employeeId, startDate, endDate)`
- **Nội dung**: Select nhân viên, 2 input ngày, nút tìm kiếm.

### AdminAttendanceTable

- **Props**: `sessions: AdminAttendanceItem[]`, `loading: boolean`, `onViewPhoto(session)`, `onEditTimestamp(session)`
- **Nội dung**: Render bảng dữ liệu hoặc EmptyState khi rỗng.

### AdminAttendanceRow

- **Props**: `session: AdminAttendanceItem`, `onViewPhoto()`, `onEditTimestamp()`
- **data-testid**: `admin-attendance-row-{sessionId}`

### PhotoViewerModal

- **Props**: `session: AdminAttendanceItem | null`, `isOpen: boolean`, `onClose()`
- **Nội dung**: Hiển thị 2 ảnh (check-in và check-out) cạnh nhau. Nếu `photoUrl = null` → hiện placeholder "Không có ảnh".
- **data-testid**: `photo-viewer-modal`

### EditTimestampModal

- **Props**: `session: AdminAttendanceItem | null`, `isOpen: boolean`, `onClose()`, `onSave(sessionId, checkinTime?, checkoutTime?)`
- **State nội bộ**:
  - `checkinTime: string` — ISO datetime string
  - `checkoutTime: string` — ISO datetime string
  - `saving: boolean`
  - `validationError: string | null`
- **Validation phía client**:
  - `checkinTime` phải trước `checkoutTime`.
  - Trường `checkoutTime` bị disabled nếu session `OPEN`.
- **data-testid**: `edit-timestamp-modal`

### PaginationControls

- **Props**: `currentPage`, `totalPages`, `onPageChange(page: number)`

## 3. Luồng Tương tác Người dùng (User Interaction Flow)

1. Admin vào trang `/admin/attendance`.
2. Hệ thống tải danh sách tất cả nhân viên (cho EmployeeSelect) và danh sách chấm công (không lọc, trang 1, 20/trang).
3. Admin chọn nhân viên, nhập ngày tháng, nhấn "Tìm kiếm" → gọi lại API với params.
4. Admin nhấn **[Xem ảnh]** → `PhotoViewerModal` mở, hiển thị ảnh check-in và check-out.
5. Admin nhấn **[Sửa giờ]** → `EditTimestampModal` mở với giờ hiện tại.
6. Admin nhập giờ mới, nhấn **[Lưu]**:
   - Validate client-side (`checkin < checkout`).
   - Gọi `PATCH /admin/attendance/:sessionId`.
   - Nếu thành công → đóng modal, refresh danh sách.
   - Nếu lỗi server → hiện thông báo lỗi trong modal.
7. Admin dùng PaginationControls để xem các trang khác.

## 4. Điểm Tích hợp API (API Integration Points)

| Action                  | Endpoint                                                             | Service method                                             |
| ----------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------- |
| Lấy danh sách chấm công | `GET /admin/attendance?employeeId=&startDate=&endDate=&page=&limit=` | `adminAttendanceService.getList(params)`                   |
| Cập nhật giờ            | `PATCH /admin/attendance/:sessionId`                                 | `adminAttendanceService.updateTimestamps(sessionId, body)` |
| Lấy danh sách nhân viên | `GET /users` (tái dùng từ U2)                                        | `usersService.getList()`                                   |

## 5. Quy tắc Validation Phía Client (Client-Side Validation)

- `startDate` ≤ `endDate` (cả hai kiểu `date` input).
- `checkinTime < checkoutTime` khi lưu EditTimestampModal.
- `checkoutTime` bị disabled/readonly khi `session.status === 'OPEN'`.
- Tất cả trường datetime dùng `type="datetime-local"` (HTML5).
