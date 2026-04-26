import { LoginForm } from "@/u1-auth/components/LoginForm";

export default function HomePage() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "400px",
        margin: "4rem auto",
      }}
    >
      <h1 style={{ marginBottom: "1.5rem" }}>Check In Management</h1>
      <LoginForm />
    </main>
  );
}
