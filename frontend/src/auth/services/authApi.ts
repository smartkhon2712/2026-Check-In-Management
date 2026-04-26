export type LoginPayload = { loginId: string; password: string };
export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

async function request(path: string, init: RequestInit) {
  const response = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body?.message || "Request failed");
  }
  return body;
}

export const authApi = {
  login: (payload: LoginPayload) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  changePassword: (payload: ChangePasswordPayload, accessToken: string) =>
    request("/auth/change-password", {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify(payload),
    }),
  refreshToken: (refreshToken: string) =>
    request("/auth/refresh-token", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    }),
  logout: (refreshToken: string) =>
    request("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    }),
};
