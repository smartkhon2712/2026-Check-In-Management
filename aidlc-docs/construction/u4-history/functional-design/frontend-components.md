# Frontend Components - Unit 4 (u4-history)

## 1. Cây Component (Component Hierarchy)

```
AttendanceHistoryPage (app/(dashboard)/attendance/history/page.tsx)
├── DateRangeFilter (components/attendance-history/DateRangeFilter.tsx)
│   ├── Input [startDate] (shadcn/ui Input)
│   ├── Input [endDate] (shadcn/ui Input)
│   └── Button [Lọc / Filter]
├── AttendanceHistoryList (components/attendance-history/AttendanceHistoryList.tsx)
│   ├── AttendanceHistoryItem[] (components/attendance-history/AttendanceHistoryItem.tsx)
│   │   ├── Cột Ngày
│   │   ├── Cột Giờ Check-in
│   │   ├── Cột Giờ Check-out (hoặc dấu "—" nếu OPEN)
│   │   └── Badge Trạng thái (OPEN / COMPLETED)
│   └── EmptyState (khi không có dữ liệu)
└── PaginationControls (components/attendance-history/PaginationControls.tsx)
    ├── Button [Trang trước]
    ├── Hiển thị "Trang X / Y"
    └── Button [Trang sau]
```

## 2. Props và State (Props & State Definitions)

### AttendanceHistoryPage

- **State**:
  - `sessions: AttendanceHistoryItem[]` — Danh sách kết quả hiện tại
  - `loading: boolean` — Trạng thái đang tải
  - `error: string | null` — Thông báo lỗi (nếu có)
  - `currentPage: number` — Trang hiện tại (mặc định: 1)
  - `totalPages: number` — Tổng số trang
  - `startDate: string` — Chuỗi ngày bắt đầu (YYYY-MM-DD hoặc rỗng)
  - `endDate: string` — Chuỗi ngày kết thúc (YYYY-MM-DD hoặc rỗng)
- **Effect**: Tự động gọi API khi `currentPage`, `startDate`, hoặc `endDate` thay đổi.

### DateRangeFilter

- **Props**: `startDate`, `endDate`, `onFilter(startDate, endDate)`
- **Nội dung**: 2 input ngày tháng loại `date` (HTML5), nút "Lọc" kích hoạt callback `onFilter`.

### AttendanceHistoryList

- **Props**: `sessions: AttendanceHistoryItem[]`, `loading: boolean`
- **Nội dung**: Render danh sách `AttendanceHistoryItem`. Nếu `loading` hiện Skeleton. Nếu `sessions.length === 0` hiện EmptyState.

### AttendanceHistoryItem

- **Props**: `session: AttendanceHistoryItem`
- **Nội dung**: Hiển thị 1 dòng trong danh sách, bao gồm:
  - Ngày (định dạng DD/MM/YYYY)
  - Giờ Check-in (định dạng HH:mm)
  - Giờ Check-out (HH:mm hoặc `"—"` nếu session OPEN)
  - Badge trạng thái: `COMPLETED` (màu xanh) / `OPEN` (màu vàng)
- **data-testid**: `attendance-history-item-{sessionId}` (cho automation test)

### PaginationControls

- **Props**: `currentPage`, `totalPages`, `onPageChange(page: number)`
- **Nội dung**: Nút Trước / Sau, vô hiệu hóa khi đã ở đầu/cuối.

## 3. Luồng Tương tác Người dùng (User Interaction Flow)

1. Nhân viên vào trang `/attendance/history`.
2. Trang tải ngay lập tức danh sách lịch sử (không filter, trang 1, 10 items/trang).
3. Nếu không có dữ liệu: hiện EmptyState "Bạn chưa có lịch sử chấm công nào."
4. Nếu có dữ liệu: hiện danh sách session, mỗi dòng gồm ngày, giờ in/out, trạng thái.
5. Nhân viên điền `startDate` và/hoặc `endDate`, nhấn "Lọc" → gọi lại API với filter.
6. Nếu kết quả filter rỗng: hiện EmptyState "Không có dữ liệu trong khoảng thời gian đã chọn."
7. Nhân viên nhấn nút phân trang để xem các trang tiếp theo.

## 4. Điểm Tích hợp API (API Integration Points)

- `GET /attendance/history?startDate=&endDate=&page=&limit=` → `attendanceService.getHistory(params)`
- Response mapping: `AttendanceHistoryResponseDto` → state `sessions`, `totalPages`.

## 5. Quy tắc Validation Phía Client (Client-Side Validation)

- `startDate` và `endDate` phải là chuỗi ngày hợp lệ (trình duyệt kiểm tra qua `type="date"` input).
- Nếu `startDate > endDate`, hiện thông báo lỗi inline: "Ngày bắt đầu phải trước ngày kết thúc." và không gọi API.
