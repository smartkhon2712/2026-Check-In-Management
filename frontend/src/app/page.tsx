import { LoginForm } from "@/auth/components/LoginForm";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.heroSection}>
          <h1 className={styles.title}>
            <span className={styles.gradientText}>Nexus</span> Chấm Công
          </h1>
          <p className={styles.subtitle}>Quản lý nhân sự an toàn, liền mạch và thông minh.</p>
        </div>
        <div className={styles.authSection}>
          <div className="glass-panel" style={{ padding: "2.5rem" }}>
            <h2 className={styles.formTitle}>Chào Mừng Trở Lại</h2>
            <p className={styles.formSubtitle}>Đăng nhập để truy cập bảng điều khiển của bạn</p>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
