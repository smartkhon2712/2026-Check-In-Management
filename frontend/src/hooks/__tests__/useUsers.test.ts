import { renderHook, act } from '@testing-library/react';
import { useUsers } from '../useUsers';
import { usersService } from '../../services/users.service';

jest.mock('../../services/users.service');

describe('useUsers', () => {
  it('should fetch users and update state', async () => {
    const mockData = {
      data: [{ id: '1', username: 'test', phone: '123', full_name: 'Test', employee_id: 'E1', role: 'USER' }],
      meta: { page: 1, take: 10, itemCount: 1, pageCount: 1, hasPreviousPage: false, hasNextPage: false }
    };
    (usersService.getUsers as jest.Mock).mockResolvedValue(mockData);

    const { result } = renderHook(() => useUsers());

    expect(result.current.loading).toBe(false);

    await act(async () => {
      await result.current.fetchUsers(1, '');
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });
});
