"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const router = useRouter();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error, isAuthenticated, _hasHydrated } = useAuthStore();

  useEffect(() => {
    if (_hasHydrated && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [_hasHydrated, isAuthenticated, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const success = await login(loginId, password);
    if (success) {
      router.push("/dashboard");
    }
  }

  return (
    <form data-testid="login-form" onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="loginId">Tên đăng nhập</label>
        <input
          id="loginId"
          data-testid="login-form-loginid-input"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="Username hoặc số điện thoại"
          className={styles.input}
          autoComplete="username"
          required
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
          required
        />
      </div>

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

      <button
        data-testid="login-form-submit-button"
        type="submit"
        disabled={isLoading}
        className={styles.submitButton}
      >
        <span className={styles.buttonContent}>
          {isLoading && <span className={styles.spinner}></span>}
          {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
        </span>
      </button>
    </form>
  );
}

// ── kept for backward compat with tests ──
export { getLoginErrorBanner } from "./LoginErrorBanner";
