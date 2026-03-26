"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Plan { id: string; name: string; type: string; price: string; stripePriceId: string | null; isActive: boolean; description: string | null; }

function PlansContent() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [syncing, setSyncing] = useState(false);

  const load = () => api.get("/admin/plans").then(({ data }) => setPlans(data.data.plans));
  useEffect(() => { load(); }, []);

  const syncStripe = async () => {
    setSyncing(true);
    try {
      await api.post("/admin/plans/sync-stripe");
      toast.success("Stripe prices synced!");
      load();
    } catch { toast.error("Sync failed"); }
    finally { setSyncing(false); }
  };

  const updatePrice = async (id: string, price: string) => {
    try {
      await api.patch(`/admin/plans/${id}`, { price: Number(price) });
      toast.success("Price updated");
      load();
    } catch { toast.error("Failed"); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Admin</Link>
        <h1 style={{ fontWeight: 800, fontSize: 18 }}>Plans</h1>
        <button onClick={syncStripe} disabled={syncing}
          style={{ background: syncing ? "rgba(255,255,255,0.3)" : "#fff", color: "#000", padding: "8px 20px", borderRadius: 100, fontSize: 13, fontWeight: 700, border: "none", cursor: syncing ? "not-allowed" : "pointer" }}>
          {syncing ? "Syncing..." : "Sync Stripe Prices"}
        </button>
      </nav>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 48px" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>Subscription Plans</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6 }}>Manage pricing and sync with Stripe</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {plans.map((p) => (
            <div key={p.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 22, fontWeight: 900 }}>{p.name}</span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.06)", padding: "3px 10px", borderRadius: 100 }}>{p.type}</span>
                  </div>
                  {p.description && <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>{p.description}</p>}
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: p.isActive ? "rgba(74,222,128,0.12)" : "rgba(239,68,68,0.12)", color: p.isActive ? "#4ade80" : "#f87171" }}>
                  {p.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Price £</label>
                  <input type="number" step="0.01" defaultValue={Number(p.price).toFixed(2)}
                    onBlur={(e) => updatePrice(p.id, e.target.value)}
                    style={{ width: 120, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 14px", color: "#fff", fontSize: 16, fontWeight: 700, outline: "none" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Stripe Status</label>
                  {p.stripePriceId ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#4ade80", fontSize: 13 }}>
                      <span>✓</span> <span>Synced</span>
                      <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, marginLeft: 4 }}>{p.stripePriceId.slice(0, 20)}...</span>
                    </div>
                  ) : (
                    <div style={{ color: "#facc15", fontSize: 13 }}>⚠ Not synced — click "Sync Stripe Prices"</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminPlansPage() {
  return <AuthGuard requireAdmin><PlansContent /></AuthGuard>;
}
