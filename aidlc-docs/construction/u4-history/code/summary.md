# Code Generation Summary - Unit 4 (u4-history)

## Stories Implemented

- **E2-S1**: Xem lịch sử chấm công theo danh sách (phân trang, mới nhất trước)
- **E2-S2**: Lọc lịch sử theo khoảng ngày (startDate / endDate)
- **E2-E1**: Hiển thị thông báo Empty State khi không có dữ liệu

## Files Created

### Backend

| File                                                  | Mô tả                                                      |
| ----------------------------------------------------- | ---------------------------------------------------------- |
| `backend/src/attendance/dto/get-history-query.dto.ts` | DTO validate query params: startDate, endDate, page, limit |
| `backend/tests/attendance/attendance-history.spec.ts` | Unit tests cho getHistory (5 test cases)                   |

### Frontend

| File                                                                   | Mô tả                                                                  |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `frontend/src/components/attendance-history/DateRangeFilter.tsx`       | Component bộ lọc khoảng ngày với client-side validation                |
| `frontend/src/components/attendance-history/AttendanceHistoryItem.tsx` | Component hiển thị 1 dòng lịch sử (ngày, giờ in/out, badge trạng thái) |
| `frontend/src/app/attendance/history/page.tsx`                         | Trang lịch sử chấm công với filter, list, pagination, empty state      |
| `frontend/tests/attendance/attendance-history.test.ts`                 | Frontend tests cho history service (5 test cases)                      |

## Files Modified

### Backend

| File                                              | Thay đổi                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `backend/src/attendance/attendance.service.ts`    | Thêm method `getHistory(userId, startDate?, endDate?, page?, limit?)` với offset pagination |
| `backend/src/attendance/attendance.controller.ts` | Thêm endpoint `GET /attendance/history` với `@Query() GetHistoryQueryDto`                   |

### Frontend

| File                                               | Thay đổi                                                                                                             |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `frontend/src/services/attendance.service.ts`      | Thêm interfaces (AttendanceHistoryItem, AttendanceHistoryResponse, AttendanceHistoryParams) và method `getHistory()` |
| `frontend/src/components/layout/SidebarLayout.tsx` | Thêm nav item "Lịch sử Chấm công" → `/attendance/history`; fix exact-match active state cho `/attendance`            |

## Không có Thay đổi Schema

- Prisma schema không thay đổi — Unit 4 tái sử dụng `AttendanceSession` và `AttendanceRecord` từ Unit 3.
- Không cần chạy migration mới.

## NFR Patterns Applied

- **Data Scoping**: `userId` luôn từ JWT, không từ query parameter.
- **Input Validation**: `GetHistoryQueryDto` với class-validator decorators.
- **Offset Pagination**: `Promise.all([findMany, count])` cho performance tốt hơn.
- **Empty State**: HTTP 200 với `data: []` thay vì 404 khi không có dữ liệu.
