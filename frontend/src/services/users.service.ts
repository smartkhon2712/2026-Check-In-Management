import api from './api';
import { User, PageDto } from '../types/user';

export const usersService = {
  getUsers: async (page = 1, search = '') => {
    const response = await api.get<PageDto<User>>('/users', {
      params: { page, search, take: 10 },
    });
    return response.data;
  },

  createUser: async (data: Partial<User> & { password?: string }) => {
    const response = await api.post<User>('/users', data);
    return response.data;
  },

  updateUser: async (id: string, data: Partial<User>) => {
    const response = await api.patch<User>(`/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: string) => {
    await api.delete(`/users/${id}`);
  },

  resetPassword: async (id: string, newPassword: string) => {
    await api.post(`/users/${id}/reset-password`, { newPassword });
  },
};
