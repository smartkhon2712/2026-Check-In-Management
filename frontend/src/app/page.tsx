import { LoginForm } from "@/auth/components/LoginForm";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.heroSection}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Hệ thống quản lý nhân sự
          </div>
          <h1 className={styles.title}>
            <span className={styles.gradientText}>Nexus</span>
            <br />
            Chấm Công
          </h1>
          <p className={styles.subtitle}>
            Quản lý chấm công, phân quyền nhân sự và theo dõi hoạt động nhóm — an toàn, thông minh và liền mạch.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              Check-in / Check-out nhanh chóng
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              Phân quyền Admin / Nhân viên
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              Bảo mật token JWT hiện đại
            </div>
          </div>
        </div>

        {/* Auth Section */}
        <div className={styles.authSection}>
          <div className={`glass-panel ${styles.authCard}`}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Chào Mừng Trở Lại</h2>
              <p className={styles.formSubtitle}>Đăng nhập để truy cập bảng điều khiển của bạn</p>
            </div>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
