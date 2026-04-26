"use client";

import { useState } from "react";
import { authApi } from "../services/authApi";

export function LoginForm() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await authApi.login({ loginId, password });
      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("refreshToken", result.refreshToken);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return <p>Login successful! Welcome, {loginId}.</p>;
  }

  return (
    <form data-testid="login-form" onSubmit={handleSubmit}>
      <div style={{ marginBottom: "0.75rem" }}>
        <input
          data-testid="login-form-loginid-input"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="Username or phone"
          style={{ display: "block", padding: "0.5rem", width: "100%" }}
        />
      </div>
      <div style={{ marginBottom: "0.75rem" }}>
        <input
          data-testid="login-form-password-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ display: "block", padding: "0.5rem", width: "100%" }}
        />
      </div>
      <button
        data-testid="login-form-submit-button"
        type="submit"
        disabled={loading}
        style={{ padding: "0.5rem 1.5rem" }}
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
      {error && (
        <div
          data-testid="login-form-error-banner"
          role="alert"
          style={{ color: "#b00020", marginTop: "0.75rem" }}
        >
          {error}
        </div>
      )}
    </form>
  );
}

// ── kept for backward compat with tests ──
export { getLoginErrorBanner } from "./LoginErrorBanner";
