"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/Loader";

interface Analytics {
  users: { total: number };
  subscriptions: { active: number; revenue: string; byPlan: { plan: string; count: number }[] };
  draws: { total: number };
  winners: { total: number; totalPaid: string; totalAwarded: string };
}

function AdminContent() {
  const router = useRouter();
  const { clearAuth } = useAuthStore();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);

  useEffect(() => {
    api.get("/admin/analytics").then(({ data }) => setAnalytics(data.data));
  }, []);

  if (!analytics) return <Loader text="Loading analytics..." />;

  const card: React.CSSProperties = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 20, padding: "24px 28px" };
  const lbl: React.CSSProperties = { color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 8 };

  const stats = analytics ? [
    { label: "Total Users", value: analytics.users.total },
    { label: "Active Subscriptions", value: analytics.subscriptions.active },
    { label: "Total Revenue", value: `£${Number(analytics.subscriptions.revenue || 0).toFixed(2)}` },
    { label: "Total Draws", value: analytics.draws.total },
    { label: "Total Winners", value: analytics.winners.total },
    { label: "Total Awarded", value: `£${Number(analytics.winners.totalAwarded || 0).toFixed(2)}` },
    { label: "Total Paid Out", value: `£${Number(analytics.winners.totalPaid || 0).toFixed(2)}` },
  ] : [];

  const links = [
    { href: "/admin/users", label: "Manage Users", icon: "👥" },
    { href: "/admin/draws", label: "Manage Draws", icon: "🎯" },
    { href: "/admin/charities", label: "Manage Charities", icon: "❤️" },
    { href: "/admin/winners", label: "Verify Winners", icon: "🏆" },
    { href: "/admin/plans", label: "Manage Plans", icon: "💳" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 10, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700 }}>Digital Heroes Golf</span>
          <span style={{ background: "rgba(139,92,246,0.2)", color: "#a78bfa", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100 }}>ADMIN</span>
        </div>
        <button onClick={() => { clearAuth(); router.push("/"); }}
          style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.4)", padding: "8px 18px", borderRadius: 100, cursor: "pointer", fontSize: 13 }}>
          Logout
        </button>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 48px" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Admin Dashboard</p>
          <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em" }}>Overview</h1>
        </div>

        {/* Stats grid */}
        {analytics ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 48 }}>
            {stats.map((s) => (
              <div key={s.label} style={card}>
                <p style={lbl}>{s.label}</p>
                <p style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>{s.value}</p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 48 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ ...card, height: 96, background: "rgba(255,255,255,0.02)" }} />
            ))}
          </div>
        )}

        {/* Plan breakdown */}
        {analytics?.subscriptions.byPlan && analytics.subscriptions.byPlan.length > 0 && (
          <div style={{ ...card, marginBottom: 48 }}>
            <p style={{ ...lbl, marginBottom: 16 }}>Subscriptions by Plan</p>
            <div style={{ display: "flex", gap: 24 }}>
              {analytics.subscriptions.byPlan.map((p) => (
                <div key={p.plan} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22, fontWeight: 900 }}>{p.count}</span>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>{p.plan}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Quick Actions</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {links.map((l) => (
              <Link key={l.href} href={l.href}
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 28px", textDecoration: "none", color: "#fff", display: "block", transition: "border-color 0.2s" }}>
                <div style={{ fontSize: 28, marginBottom: 16 }}>{l.icon}</div>
                <p style={{ fontWeight: 700, fontSize: 16 }}>{l.label} →</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return <AuthGuard requireAdmin><AdminContent /></AuthGuard>;
}
