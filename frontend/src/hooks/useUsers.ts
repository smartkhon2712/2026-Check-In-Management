import { useState, useCallback } from 'react';
import { usersService } from '../services/users.service';
import { User, PageDto } from '../types/user';

export const useUsers = () => {
  const [data, setData] = useState<PageDto<User> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async (page: number, search: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await usersService.getUsers(page, search);
      setData(result);
    } catch (err: any) {
      if (err.response?.status === 429) {
        setError('Too many requests. Please try again later.');
      } else {
        setError(err.response?.data?.message || 'Failed to fetch users');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = async (userData: Partial<User> & { password?: string }) => {
    try {
      const newUser = await usersService.createUser(userData);
      // Optional: Refetch data or just return
      return newUser;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create user');
    }
  };

  return { data, loading, error, fetchUsers, createUser };
};
