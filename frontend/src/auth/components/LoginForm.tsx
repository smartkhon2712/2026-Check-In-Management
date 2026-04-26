"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "../services/authApi";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const router = useRouter();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await authApi.login({ loginId, password });
      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("refreshToken", result.refreshToken);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form data-testid="login-form" onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="loginId">Tên đăng nhập / Số điện thoại</label>
        <input
          id="loginId"
          data-testid="login-form-loginid-input"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="Nhập thông tin của bạn"
          className={styles.input}
          autoComplete="username"
        />
      </div>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="password">Mật khẩu</label>
        <input
          id="password"
          data-testid="login-form-password-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className={styles.input}
          autoComplete="current-password"
        />
      </div>
      <button
        data-testid="login-form-submit-button"
        type="submit"
        disabled={loading}
        className={`${styles.button} ${loading ? styles.loading : ""}`}
      >
        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
      {error && (
        <div
          data-testid="login-form-error-banner"
          role="alert"
          className={styles.errorBanner}
        >
          <svg className={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span>{error}</span>
        </div>
      )}
    </form>
  );
}

// ── kept for backward compat with tests ──
export { getLoginErrorBanner } from "./LoginErrorBanner";
