import api from './api';
import type {
  AdminAttendanceListParams,
  AdminAttendanceListResponse,
  AdminUpdateAttendancePayload,
  AdminAttendanceUpdateResponse,
} from '../types/adminAttendance';

export const adminAttendanceService = {
  getList: async (
    params: AdminAttendanceListParams = {},
  ): Promise<AdminAttendanceListResponse> => {
    const response = await api.get('/admin/attendance', { params });
    return response.data;
  },

  updateTimestamps: async (
    sessionId: string,
    payload: AdminUpdateAttendancePayload,
  ): Promise<AdminAttendanceUpdateResponse> => {
    const response = await api.patch(`/admin/attendance/${sessionId}`, payload);
    return response.data;
  },
};
