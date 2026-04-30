import api from './api';

export interface AttendanceStatus {
  status: 'NO_SESSION' | 'OPEN' | 'COMPLETED';
  session?: {
    id: string;
    checkInRecordId: string;
    checkOutRecordId: string | null;
    date: string;
    status: string;
    checkInRecord?: any;
    checkOutRecord?: any;
  };
}

export interface AttendanceHistoryCheckEvent {
  timestamp: string;
  latitude: number;
  longitude: number;
  photoUrl: string | null;
}

export interface AttendanceHistoryItem {
  sessionId: string;
  date: string;
  status: 'OPEN' | 'COMPLETED';
  checkIn: AttendanceHistoryCheckEvent;
  checkOut: AttendanceHistoryCheckEvent | null;
}

export interface AttendanceHistoryResponse {
  data: AttendanceHistoryItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AttendanceHistoryParams {
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export const attendanceService = {
  getStatus: async (): Promise<AttendanceStatus> => {
    const response = await api.get('/attendance/status');
    return response.data;
  },

  checkIn: async (formData: FormData) => {
    const response = await api.post('/attendance/check-in', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  checkOut: async (formData: FormData) => {
    const response = await api.post('/attendance/check-out', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getHistory: async (
    params: AttendanceHistoryParams = {},
  ): Promise<AttendanceHistoryResponse> => {
    const response = await api.get('/attendance/history', { params });
    return response.data;
  },
};
