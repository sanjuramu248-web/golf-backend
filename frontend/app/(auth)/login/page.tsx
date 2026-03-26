"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const { isAuthenticated, isAdmin } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace(isAdmin() ? "/admin" : "/dashboard");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      const meRes = await api.get("/auth/me", { headers: { Authorization: `Bearer ${data.data.accessToken}` } });
      setAuth(meRes.data.data.user, data.data.accessToken, data.data.refreshToken);
      toast.success("Welcome back!");
      router.push(data.data.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Login failed");
    } finally { setLoading(false); }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 14, padding: "14px 16px", color: "#fff", fontSize: 15, outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", display: "flex", fontFamily: "var(--font-poppins), -apple-system, sans-serif" }}>

      {/* Left panel */}
      <div style={{ width: "50%", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.07)", padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff" }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 12, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Digital Heroes Golf</span>
        </Link>

        <div>
          <h2 style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 16 }}>
            Golf that<br />changes lives.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16 }}>Subscribe · Score · Win · Give</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { value: "500+", label: "Active players" },
            { value: "£40K+", label: "Prizes distributed" },
            { value: "12", label: "Charities supported" },
            { value: "100%", label: "Secure payments" },
          ].map((s) => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 20px" }}>
              <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 32px" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h1 style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 8 }}>Welcome back</h1>
          <p style={{ color: "rgba(255,255,255,0.35)", marginBottom: 36, fontSize: 15 }}>Sign in to your account</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={inputStyle} placeholder="you@example.com" />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Password</label>
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={inputStyle} placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading}
              style={{ width: "100%", background: loading ? "rgba(255,255,255,0.5)" : "#fff", color: "#000", padding: "16px", borderRadius: 14, fontWeight: 800, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer", marginTop: 8 }}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>or</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {["google", "github"].map((provider) => (
              <a key={provider} href={`${process.env.NEXT_PUBLIC_API_URL}/oauth/${provider}`}
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: "12px", fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none", textTransform: "capitalize" }}>
                {provider === "google" ? "🔵" : "⚫"} {provider}
              </a>
            ))}
          </div>

          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontSize: 14, marginTop: 24 }}>
            No account?{" "}
            <Link href="/register" style={{ color: "#fff", fontWeight: 700, textDecoration: "none" }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
