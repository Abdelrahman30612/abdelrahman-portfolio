"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) { router.push("/admin"); router.refresh(); }
    else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "كلمة السر غلط، جرّب تاني");
    }
  }
  return (
    <div className="admin">
      <form className="login-box" onSubmit={submit}>
        <h1>داش بورد الموقع</h1>
        <p style={{ color: "var(--mut)" }}>الدخول لصاحب الموقع بس.</p>
        <label htmlFor="admin-password">كلمة السر</label>
        <input id="admin-password" name="password" type="password" value={password} autoFocus
          autoComplete="current-password" required aria-invalid={!!error}
          aria-describedby={error ? "login-error" : undefined}
          onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        {error && <p id="login-error" role="alert" style={{ color: "#ff9c9c", marginTop: 10 }}>{error}</p>}
        <button className="btn" type="submit" style={{ marginTop: 20, width: "100%", justifyContent: "center" }}>
          دخول
        </button>
      </form>
    </div>
  );
}
