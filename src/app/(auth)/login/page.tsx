import LoginForm from "@/app/_components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 100px)",
        backgroundColor: "#f9fafb",
        padding: "1rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#ffffff",
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb",
        }}
      >
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "1.5rem",
            textAlign: "center",
          }}
        >
          Login
        </h1>

        <LoginForm />

        <p
          style={{
            marginTop: "1rem",
            fontSize: "0.875rem",
            color: "#4b5563",
            textAlign: "center",
          }}
        >
          Don't have an account?{" "}
          <Link
            href="/register"
            style={{ color: "#2563eb", fontWeight: "500" }}
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}