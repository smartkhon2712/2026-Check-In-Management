"use client";

import { ChangePasswordForm } from "@/auth/components/ChangePasswordForm";
import { SidebarLayout } from "@/components/layout/SidebarLayout";
import styles from "./change-password.module.css";

export default function ChangePasswordPage() {
  return (
    <SidebarLayout>
      <div className={`glass-panel ${styles.formContainer}`} style={{ margin: '2rem auto', maxWidth: '600px', width: '100%' }}>
        <header className={styles.header}>
          <h1 className={styles.title}>Đổi Mật Khẩu</h1>
          <p className={styles.subtitle}>Cập nhật mật khẩu mới cho tài khoản của bạn</p>
        </header>
        <ChangePasswordForm />
      </div>
    </SidebarLayout>
  );
}
