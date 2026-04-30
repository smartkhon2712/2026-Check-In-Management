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
};
