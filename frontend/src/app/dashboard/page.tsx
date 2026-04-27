"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "../../auth/services/authApi";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/");
    } else {
      try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(window.atob(base64));
        setUser({
          username: payload.username || "Người dùng",
          role: payload.role === "admin" ? "Quản trị viên" : "Nhân viên"
        });
      } catch (e) {
        localStorage.clear();
        router.push("/");
      }
    }
  }, [router]);

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      try {
        await authApi.logout(refreshToken);
      } catch (e) {
        console.error("Logout error:", e);
      }
    }
    localStorage.clear();
    router.push("/");
  };

  if (!user) return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}></div>
      <p>Đang tải dữ liệu...</p>
    </div>
  );

  return (
    <div className={styles.dashboardLayout}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.gradientText}>Nexus</span> Chấm Công
        </div>
        <button onClick={handleLogout} className={styles.logoutButton}>Đăng xuất</button>
      </header>
      
      <main className={styles.mainContent}>
        <div className={`glass-panel ${styles.welcomeCard}`}>
          <div className={styles.welcomeInfo}>
            <h1 className={styles.welcomeTitle}>Xin chào, <span className={styles.gradientText}>{user.username}</span>!</h1>
            <p className={styles.welcomeSubtitle}>Bạn đang đăng nhập với quyền <strong>{user.role}</strong>. Chúc bạn một ngày làm việc hiệu quả.</p>
          </div>
        </div>
        
        <div className={styles.quickActions}>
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
          
          {user.role === "Quản trị viên" ? (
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
      </main>
    </div>
  );
}
