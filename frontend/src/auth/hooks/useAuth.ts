import { authApi } from "../services/authApi";

export type AuthClient = {
  loading: boolean;
  error: string | null;
  login: (loginId: string, password: string) => Promise<any | null>;
};

export function createAuthClient(): AuthClient {
  const state: AuthClient = {
    loading: false,
    error: null,
    login: async (loginId: string, password: string) => {
      state.loading = true;
      state.error = null;
      try {
        const result = await authApi.login({ loginId, password });
        localStorage.setItem("accessToken", result.accessToken);
        localStorage.setItem("refreshToken", result.refreshToken);
        return result;
      } catch (err) {
        state.error =
          err instanceof Error ? err.message : "Authentication failed";
        return null;
      } finally {
        state.loading = false;
      }
    },
  };
  return state;
}
