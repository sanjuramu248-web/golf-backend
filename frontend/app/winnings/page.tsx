"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Winner {
  id: string;
  matchType: string;
  prizeAmount: string;
  paymentStatus: string;
  isVerified: boolean;
  proofUrl: string | null;
  createdAt: string;
}

function WinningsContent() {
  const [winnings, setWinnings] = useState<Winner[]>([]);
  const [proofUrls, setProofUrls] = useState<Record<string, string>>({});

  const load = () => api.get("/winners/me").then(({ data }) => setWinnings(data.data.winners));
  useEffect(() => { load(); }, []);

  const uploadProof = async (id: string) => {
    const url = proofUrls[id];
    if (!url) return toast.error("Enter proof URL");
    try {
      await api.patch(`/winners/${id}/proof`, { proofUrl: url });
      toast.success("Proof submitted!");
      load();
    } catch { toast.error("Failed to submit proof"); }
  };

  const totalWon = winnings.reduce((sum, w) => sum + Number(w.prizeAmount), 0);

  const matchLabel = (type: string) => type.replace("MATCH_", "").replace("5", "5 Numbers").replace("4", "4 Numbers").replace("3", "3 Numbers");

  const statusColor = (status: string) => {
    if (status === "PAID") return { bg: "rgba(74,222,128,0.12)", color: "#4ade80" };
    if (status === "REJECTED") return { bg: "rgba(239,68,68,0.12)", color: "#f87171" };
    return { bg: "rgba(250,204,21,0.12)", color: "#facc15" };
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

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "64px 48px" }}>
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Prize history</p>
          <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 8 }}>My Winnings</h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16 }}>Upload proof to claim your prizes</p>
        </div>

        {/* Total won */}
        <div style={{ background: totalWon > 0 ? "rgba(74,222,128,0.06)" : "rgba(255,255,255,0.03)", border: `1px solid ${totalWon > 0 ? "rgba(74,222,128,0.2)" : "rgba(255,255,255,0.08)"}`, borderRadius: 20, padding: "24px 32px", marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginBottom: 4 }}>Total Won</p>
            <p style={{ fontSize: 44, fontWeight: 900, color: totalWon > 0 ? "#4ade80" : "#fff" }}>£{totalWon.toFixed(2)}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>{winnings.length} prize{winnings.length !== 1 ? "s" : ""}</p>
            <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginTop: 4 }}>
              {winnings.filter(w => w.paymentStatus === "PAID").length} paid out
            </p>
          </div>
        </div>

        {/* Winnings list */}
        {winnings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 20 }}>
            <div style={{ fontSize: 56, marginBottom: 20 }}>🏆</div>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 18, marginBottom: 8 }}>No winnings yet</p>
            <p style={{ color: "rgba(255,255,255,0.15)", fontSize: 14 }}>Keep entering draws — your win is coming!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {winnings.map((w) => {
              const sc = statusColor(w.paymentStatus);
              return (
                <div key={w.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "24px 28px" }}>
                  {/* Header row */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: 22, fontWeight: 900 }}>£{Number(w.prizeAmount).toFixed(2)}</span>
                        <span style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 100 }}>
                          {matchLabel(w.matchType)}
                        </span>
                      </div>
                      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
                        {new Date(w.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: w.isVerified ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: w.isVerified ? "#4ade80" : "#facc15" }}>
                        {w.isVerified ? "✓ Verified" : "Pending Verification"}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: sc.bg, color: sc.color }}>
                        {w.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Proof section */}
                  {w.proofUrl ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "rgba(96,165,250,0.06)", border: "1px solid rgba(96,165,250,0.15)", borderRadius: 12 }}>
                      <span style={{ fontSize: 16 }}>📎</span>
                      <a href={w.proofUrl} target="_blank" rel="noopener noreferrer"
                        style={{ color: "#60a5fa", fontSize: 14, textDecoration: "none", flex: 1 }}>
                        View submitted proof
                      </a>
                      <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>Submitted</span>
                    </div>
                  ) : (
                    <div>
                      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, marginBottom: 10 }}>
                        Upload a screenshot of your scores to claim this prize
                      </p>
                      <div style={{ display: "flex", gap: 10 }}>
                        <input
                          placeholder="Paste proof screenshot URL (e.g. imgur, cloudinary)"
                          value={proofUrls[w.id] ?? ""}
                          onChange={(e) => setProofUrls((p) => ({ ...p, [w.id]: e.target.value }))}
                          style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none" }}
                        />
                        <button onClick={() => uploadProof(w.id)}
                          style={{ background: "#fff", color: "#000", padding: "12px 22px", borderRadius: 12, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
                          Submit Proof
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function WinningsPage() {
  return <AuthGuard><WinningsContent /></AuthGuard>;
}
