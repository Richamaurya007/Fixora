"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email and password.");
      return;
    }

    // Demo-only client-side session. Connect a real authentication service before production.
    const user = { email: email.trim(), role };
    localStorage.setItem("fixoraUser", JSON.stringify(user));
    router.push(role === "technician" ? "/technician" : "/dashboard");
  };

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <a href="/" style={styles.logo}>🔧 Fixora</a>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.subtitle}>Log in to manage your repair services.</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <label style={styles.label} htmlFor="role">Login as</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)} style={styles.input}>
            <option value="customer">Customer</option>
            <option value="technician">Technician</option>
          </select>

          <label style={styles.label} htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />

          <label style={styles.label} htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />

          {error && <p role="alert" style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button}>Log In</button>
        </form>

        <p style={styles.footer}>Don't have an account? <a href="/register" style={styles.link}>Create an account</a></p>
        <a href="/" style={styles.homeLink}>← Back to home</a>
      </section>
    </main>
  );
}

const styles = {
  page: { minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", background: "#f1f5f9", fontFamily: "Arial, sans-serif", color: "#172554" },
  card: { width: "100%", maxWidth: "430px", background: "#fff", borderRadius: "18px", padding: "36px", boxShadow: "0 12px 40px rgba(15,23,42,.10)" },
  logo: { display: "inline-block", color: "#2563eb", fontSize: "25px", fontWeight: 800, textDecoration: "none", marginBottom: "24px" },
  title: { margin: "0 0 8px", fontSize: "30px" },
  subtitle: { color: "#64748b", margin: "0 0 26px", lineHeight: 1.5 },
  form: { display: "grid", gap: "12px" },
  label: { fontSize: "14px", fontWeight: 700, marginTop: "6px" },
  input: { width: "100%", boxSizing: "border-box", padding: "13px 14px", border: "1px solid #cbd5e1", borderRadius: "9px", fontSize: "15px", background: "white", color: "#0f172a" },
  button: { marginTop: "10px", padding: "14px", border: 0, borderRadius: "9px", background: "#2563eb", color: "white", fontWeight: 700, fontSize: "16px", cursor: "pointer" },
  error: { color: "#b91c1c", margin: 0, fontSize: "14px" },
  footer: { color: "#64748b", fontSize: "14px", textAlign: "center", marginTop: "24px" },
  link: { color: "#2563eb", fontWeight: 700, textDecoration: "none" },
  homeLink: { display: "block", textAlign: "center", marginTop: "18px", color: "#475569", textDecoration: "none", fontSize: "14px" },
};
