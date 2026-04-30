"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { SidebarLayout } from "@/components/layout/SidebarLayout";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const router = useRouter();
  const { user, _hasHydrated } = useAuthStore();

  if (!user && _hasHydrated) {
    // Let SidebarLayout handle the redirect, but prevent rendering children that require user
    return <SidebarLayout><></></SidebarLayout>;
  }

  if (!user) return null;

  return (
    <SidebarLayout>
      <div className={styles.mainContent}>
        <div className={`glass-panel ${styles.welcomeCard}`}>
          <div className={styles.welcomeInfo}>
            <h1 className={styles.welcomeTitle}>Xin chào, <span className={styles.gradientText}>{user.username}</span>!</h1>
            <p className={styles.welcomeSubtitle}>Bạn đang đăng nhập với quyền <strong>{user.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'}</strong>. Chúc bạn một ngày làm việc hiệu quả.</p>
          </div>
        </div>
        
        <div className={styles.quickActions}>
          <Link href="/attendance" className={`glass-panel ${styles.actionCard}`}>
            <div className={styles.actionIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className={styles.actionText}>
              <h3>Chấm công</h3>
              <p>Thực hiện check-in/check-out hàng ngày</p>
            </div>
          </Link>
          
          <Link href="/change-password" className={`glass-panel ${styles.actionCard}`}>
            <div className={styles.actionIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <div className={styles.actionText}>
              <h3>Đổi mật khẩu</h3>
              <p>Cập nhật mật khẩu để bảo vệ tài khoản</p>
            </div>
          </Link>
          
          {user.role === "admin" ? (
            <Link href="/admin/users" className={`glass-panel ${styles.actionCard}`}>
              <div className={styles.actionIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className={styles.actionText}>
                <h3>Quản lý nhân viên</h3>
                <p>Quản lý tài khoản và phân quyền</p>
              </div>
            </Link>
          ) : (
            <div className={`glass-panel ${styles.actionCard} ${styles.disabledAction}`}>
              <div className={styles.actionIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className={styles.actionText}>
                <h3>Quản lý nhân viên</h3>
                <p>Tính năng chỉ dành cho quản trị viên</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
