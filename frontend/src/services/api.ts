import axios from 'axios';
import { toast } from 'sonner';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth state
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');

      // Clear Zustand persisted store
      try {
        const raw = localStorage.getItem('auth-storage');
        if (raw) {
          const parsed = JSON.parse(raw);
          parsed.state = {
            ...parsed.state,
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
          };
          localStorage.setItem('auth-storage', JSON.stringify(parsed));
        }
      } catch {
        // ignore parse errors
      }

      toast.error('Phiên làm việc đã kết thúc, hãy đăng nhập lại!', {
        id: 'session-expired',
      });

      // Redirect to login
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  },
);

export default api;
