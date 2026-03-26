"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";
import AuthGuard from "@/components/AuthGuard";

function ProfileContent() {
  const router = useRouter();
  const { user, setAuth, accessToken, refreshToken } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) setForm({ name: user.name ?? "", email: user.email, password: "" });
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: Record<string, string> = {};
      if (form.name) payload.name = form.name;
      if (form.email !== user?.email) payload.email = form.email;
      if (form.password) payload.password = form.password;

      await api.patch("/auth/me", payload);
      const { data } = await api.get("/auth/me");
      setAuth(data.data.user, accessToken!, refreshToken!);
      toast.success("Profile updated!");
      setForm((f) => ({ ...f, password: "" }));
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed");
    } finally { setLoading(false); }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 14, padding: "14px 16px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#fff" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 10, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700 }}>Digital Heroes Golf</span>
        </Link>
        <Link href="/dashboard" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Dashboard</Link>
      </nav>

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "64px 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>
            {user?.name?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? "?"}
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 6 }}>Your Profile</h1>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 15 }}>Update your name, email or password</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle} placeholder="Your name" />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={inputStyle} />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
              New Password <span style={{ color: "rgba(255,255,255,0.2)", textTransform: "none", letterSpacing: 0 }}>(leave blank to keep current)</span>
            </label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={inputStyle} placeholder="Min 8 characters" minLength={8} />
          </div>

          <button type="submit" disabled={loading}
            style={{ width: "100%", background: loading ? "rgba(255,255,255,0.4)" : "#fff", color: "#000", padding: "16px", borderRadius: 14, fontWeight: 800, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer", marginTop: 8 }}>
            {loading ? "Saving..." : "Save Changes →"}
          </button>
        </form>

        {/* Danger zone */}
        <div style={{ marginTop: 48, padding: 24, background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 18 }}>
          <p style={{ fontWeight: 700, marginBottom: 8, color: "rgba(255,255,255,0.7)" }}>Account</p>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, marginBottom: 16 }}>
            Role: <span style={{ color: "#fff", fontWeight: 600 }}>{user?.role}</span> ·
            Email verified: <span style={{ color: user?.isEmailVerified ? "#4ade80" : "#f87171", fontWeight: 600 }}>{user?.isEmailVerified ? "Yes" : "No"}</span>
          </p>
          <button onClick={() => { router.push("/dashboard"); }}
            style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.4)", padding: "8px 18px", borderRadius: 10, cursor: "pointer", fontSize: 13 }}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return <AuthGuard><ProfileContent /></AuthGuard>;
}
