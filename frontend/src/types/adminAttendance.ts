export interface AdminAttendanceEmployee {
  id: string;
  username: string;
  fullName: string | null;
  employeeId: string | null;
}

export interface AdminAttendanceCheckEvent {
  recordId: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  photoUrl: string | null;
}

export interface AdminAttendanceItem {
  sessionId: string;
  date: string;
  status: 'OPEN' | 'COMPLETED';
  employee: AdminAttendanceEmployee;
  checkIn: AdminAttendanceCheckEvent;
  checkOut: AdminAttendanceCheckEvent | null;
}

export interface AdminAttendanceListResponse {
  data: AdminAttendanceItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AdminAttendanceListParams {
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface AdminUpdateAttendancePayload {
  checkinTime?: string;
  checkoutTime?: string;
}

export interface AdminAttendanceUpdateResponse {
  sessionId: string;
  message: string;
  updatedAt: string;
}
