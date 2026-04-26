"use client";

import { ChangePasswordForm } from "@/auth/components/ChangePasswordForm";
import Link from "next/link";
import styles from "./change-password.module.css";

export default function ChangePasswordPage() {
  return (
    <main className={styles.main}>
      <div className={`glass-panel ${styles.formContainer}`}>
        <header className={styles.header}>
          <Link href="/dashboard" className={styles.backLink}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Quay lại bảng điều khiển
          </Link>
          <h1 className={styles.title}>Đổi Mật Khẩu</h1>
          <p className={styles.subtitle}>Cập nhật mật khẩu mới cho tài khoản của bạn</p>
        </header>
        <ChangePasswordForm />
      </div>
    </main>
  );
}
