"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions/auth";

export default function LoginForm() {
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // Prevents URL query params
    const formData = new FormData(event.currentTarget);

    try {
      await loginAction(formData);
      router.push("/contact");
    } catch (error) {
      alert("Invalid login credentials!");
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "2rem" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Login</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label style={{ display: "block", color: "#22c55e", fontWeight: "bold" }}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="user1@gmail.com"
            required
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #22c55e", borderRadius: "4px" }}
          />
        </div>

        <div>
          <label style={{ display: "block", color: "#22c55e", fontWeight: "bold" }}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••"
            required
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #22c55e", borderRadius: "4px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "0.6rem",
            backgroundColor: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Don't have an account? <Link href="/register">Register</Link>
      </p>
    </div>
  );
}