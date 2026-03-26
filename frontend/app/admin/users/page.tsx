"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/Loader";

interface User { id: string; name: string | null; email: string; role: string; isActive: boolean; createdAt: string; }

function UsersContent() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get("/admin/users").then(({ data }) => { setUsers(data.data.users); setLoading(false); });
  useEffect(() => { load(); }, []);

  if (loading) return <Loader text="Loading users..." />;

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await api.patch(`/admin/users/${id}`, { isActive: !isActive });
      toast.success("Updated");
      load();
    } catch { toast.error("Failed"); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Admin</Link>
        <h1 style={{ fontWeight: 800, fontSize: 18 }}>Users</h1>
        <span style={{ width: 60 }} />
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 48px" }}>
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>Manage Users</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6 }}>{users.length} users registered</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden" }}>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 100px 100px 120px", gap: 16, padding: "14px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            <span>Name</span><span>Email</span><span>Role</span><span>Status</span><span>Actions</span>
          </div>

          {users.map((u, i) => (
            <div key={u.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr 100px 100px 120px", gap: 16, padding: "16px 24px", borderBottom: i < users.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", alignItems: "center" }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{u.name ?? "—"}</span>
              <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 14 }}>{u.email}</span>
              <span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 100, background: u.role === "ADMIN" ? "rgba(139,92,246,0.2)" : "rgba(59,130,246,0.2)", color: u.role === "ADMIN" ? "#a78bfa" : "#60a5fa" }}>
                  {u.role}
                </span>
              </span>
              <span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 100, background: u.isActive ? "rgba(74,222,128,0.12)" : "rgba(239,68,68,0.12)", color: u.isActive ? "#4ade80" : "#f87171" }}>
                  {u.isActive ? "Active" : "Inactive"}
                </span>
              </span>
              <button onClick={() => toggleActive(u.id, u.isActive)}
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)", padding: "6px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                {u.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          ))}

          {users.length === 0 && (
            <div style={{ padding: "48px", textAlign: "center", color: "rgba(255,255,255,0.25)" }}>No users found</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  return <AuthGuard requireAdmin><UsersContent /></AuthGuard>;
}
