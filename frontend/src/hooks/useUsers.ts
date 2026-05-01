import { useState, useCallback } from 'react';
import { usersService } from '../services/users.service';
import { User, PageDto } from '../types/user';
import { toast } from 'sonner';

export const useUsers = () => {
  const [data, setData] = useState<PageDto<User> | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUsers = useCallback(async (page: number, search: string) => {
    setLoading(true);
    try {
      const result = await usersService.getUsers(page, search);
      setData(result);
    } catch (err: any) {
      if (err.response?.status === 429) {
        toast.error('Quá nhiều yêu cầu, vui lòng thử lại sau.', {
          id: 'users-fetch-error',
        });
      } else if (err.response?.status !== 401) {
        toast.error(
          err.response?.data?.message || 'Không thể tải danh sách nhân viên.',
          { id: 'users-fetch-error' },
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = async (
    userData: Partial<User> & { password?: string },
  ) => {
    try {
      const newUser = await usersService.createUser(userData);
      // Optional: Refetch data or just return
      return newUser;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create user');
    }
  };

  return { data, loading, fetchUsers, createUser };
};
