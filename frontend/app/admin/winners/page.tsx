"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Winner { id: string; userId: string; matchType: string; prizeAmount: string; paymentStatus: string; isVerified: boolean; proofUrl: string | null; createdAt: string; }

function WinnersContent() {
  const [winners, setWinners] = useState<Winner[]>([]);

  const load = () => api.get("/winners").then(({ data }) => setWinners(data.data.winners));
  useEffect(() => { load(); }, []);

  const verify = async (id: string, isVerified: boolean) => {
    try {
      await api.patch(`/winners/${id}/verify`, { isVerified, paymentStatus: isVerified ? "PENDING" : "REJECTED" });
      toast.success(isVerified ? "Approved ✓" : "Rejected");
      load();
    } catch { toast.error("Failed"); }
  };

  const markPaid = async (id: string) => {
    try {
      await api.patch(`/winners/${id}/pay`, { paymentStatus: "PAID" });
      toast.success("Marked as paid ✓");
      load();
    } catch { toast.error("Failed"); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Admin</Link>
        <h1 style={{ fontWeight: 800, fontSize: 18 }}>Winners</h1>
        <span style={{ width: 60 }} />
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 48px" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>Verify Winners</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6 }}>Review proof submissions and manage payouts</p>
        </div>

        {winners.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 20 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 16 }}>No winners yet</p>
            <p style={{ color: "rgba(255,255,255,0.15)", fontSize: 14, marginTop: 6 }}>Winners will appear here after draws are published</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {winners.map((w) => (
              <div key={w.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "24px 28px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: 18 }}>{w.matchType.replace("_", " ")}</span>
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginLeft: 12 }}>£{Number(w.prizeAmount).toFixed(2)}</span>
                    <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 4 }}>{new Date(w.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: w.isVerified ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: w.isVerified ? "#4ade80" : "#facc15" }}>
                      {w.isVerified ? "Verified" : "Pending"}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: w.paymentStatus === "PAID" ? "rgba(74,222,128,0.12)" : w.paymentStatus === "REJECTED" ? "rgba(239,68,68,0.12)" : "rgba(250,204,21,0.12)", color: w.paymentStatus === "PAID" ? "#4ade80" : w.paymentStatus === "REJECTED" ? "#f87171" : "#facc15" }}>
                      {w.paymentStatus}
                    </span>
                  </div>
                </div>

                {w.proofUrl && (
                  <a href={w.proofUrl} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-block", color: "#60a5fa", fontSize: 13, marginBottom: 16, textDecoration: "none", border: "1px solid rgba(96,165,250,0.2)", padding: "6px 14px", borderRadius: 10 }}>
                    📎 View Proof
                  </a>
                )}

                {!w.proofUrl && (
                  <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, marginBottom: 16 }}>No proof uploaded yet</p>
                )}

                <div style={{ display: "flex", gap: 10 }}>
                  {!w.isVerified && (
                    <>
                      <button onClick={() => verify(w.id, true)}
                        style={{ background: "rgba(74,222,128,0.12)", border: "1px solid rgba(74,222,128,0.2)", color: "#4ade80", padding: "8px 18px", borderRadius: 12, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                        Approve
                      </button>
                      <button onClick={() => verify(w.id, false)}
                        style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171", padding: "8px 18px", borderRadius: 12, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                        Reject
                      </button>
                    </>
                  )}
                  {w.isVerified && w.paymentStatus === "PENDING" && (
                    <button onClick={() => markPaid(w.id)}
                      style={{ background: "#fff", color: "#000", padding: "8px 20px", borderRadius: 12, cursor: "pointer", fontSize: 13, fontWeight: 700, border: "none" }}>
                      Mark as Paid ✓
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminWinnersPage() {
  return <AuthGuard requireAdmin><WinnersContent /></AuthGuard>;
}
