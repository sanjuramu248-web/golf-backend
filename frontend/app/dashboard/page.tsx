"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";
import ScoreManager from "@/components/ScoreManager";
import AuthGuard from "@/components/AuthGuard";

interface DashboardData {
  user: { name: string | null; email: string; role: string };
  subscription: { plan: string; status: string; endDate: string } | null;
  scores: { id: string; score: number; playedAt: string }[];
  charity: { charityName: string | null; contributionPercent: number } | null;
  draws: { totalEntered: number; history: { drawId: string; month: number; year: number; isPublished: boolean }[] };
  winnings: { totalWon: number; list: { id: string; matchType: string; prizeAmount: string; paymentStatus: string }[] };
}

const card: React.CSSProperties = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 24, padding: 24 };
const lbl: React.CSSProperties = { color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 };

function DashboardContent() {
  const router = useRouter();
  const { clearAuth } = useAuthStore();
  const [data, setData] = useState<DashboardData | null>(null);

  const load = () => api.get("/dashboard")
    .then(({ data: res }) => setData(res.data))
    .catch(() => { toast.error("Please subscribe to access dashboard"); router.push("/subscribe"); });

  useEffect(() => { load(); }, []);

  if (!data) return (
    <div style={{ minHeight: "100vh", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
      Loading dashboard...
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ position: "sticky", top: 0, zIndex: 40, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#fff" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 10, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 15 }}>Digital Heroes Golf</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {([["Profile", "/profile"], ["Winnings", "/winnings"], ["Donate", "/donations"]] as [string, string][]).map(([l, href]) => (
            <Link key={href} href={href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontSize: 13, border: "1px solid rgba(255,255,255,0.12)", padding: "6px 14px", borderRadius: 100 }}>{l}</Link>
          ))}
          <button onClick={() => { clearAuth(); router.push("/"); }} style={{ color: "rgba(255,255,255,0.3)", background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>Logout</button>
        </div>
      </nav>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 32px" }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>
            Hey, {data.user.name ?? data.user.email.split("@")[0]} 👋
          </h1>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6, fontSize: 15 }}>Here&apos;s your golf dashboard</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
          <div style={card}>
            <p style={lbl}>Subscription</p>
            {data.subscription ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 22, fontWeight: 900 }}>{data.subscription.plan}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100, background: data.subscription.status === "ACTIVE" ? "rgba(74,222,128,0.15)" : "rgba(239,68,68,0.15)", color: data.subscription.status === "ACTIVE" ? "#4ade80" : "#f87171" }}>
                      {data.subscription.status}
                    </span>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>Renews {new Date(data.subscription.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
                <Link href="/subscribe" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 13, border: "1px solid rgba(255,255,255,0.12)", padding: "6px 14px", borderRadius: 100 }}>Manage</Link>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <p style={{ color: "rgba(255,255,255,0.4)" }}>No active subscription</p>
                <Link href="/subscribe" style={{ background: "#fff", color: "#000", padding: "8px 18px", borderRadius: 100, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>Subscribe</Link>
              </div>
            )}
          </div>

          <div style={card}>
            <p style={lbl}>Total Won</p>
            <p style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>£{data.winnings.totalWon.toFixed(2)}</p>
            <Link href="/winnings" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 13 }}>View winnings →</Link>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <ScoreManager scores={data.scores} onUpdate={load} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={card}>
            <p style={lbl}>Your Charity</p>
            {data.charity ? (
              <div>
                <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{data.charity.charityName ?? "Selected"}</p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 12 }}>{data.charity.contributionPercent}% of your subscription</p>
                <Link href="/charities" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 13 }}>Change charity →</Link>
              </div>
            ) : (
              <div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 16 }}>No charity selected yet</p>
                <Link href="/charities" style={{ background: "#fff", color: "#000", padding: "8px 18px", borderRadius: 100, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>Choose Charity</Link>
              </div>
            )}
          </div>

          <div style={card}>
            <p style={lbl}>Draw Participation</p>
            <p style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>{data.draws.totalEntered}</p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginBottom: 16 }}>draws entered</p>
            {data.draws.history.slice(0, 2).map((d) => (
              <div key={d.drawId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 13 }}>
                <span style={{ color: "rgba(255,255,255,0.5)" }}>{d.month}/{d.year}</span>
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: d.isPublished ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: d.isPublished ? "#4ade80" : "#facc15" }}>
                  {d.isPublished ? "Published" : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {data.winnings.list.length > 0 && (
          <div style={{ ...card, marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <p style={lbl}>Recent Winnings</p>
              <Link href="/winnings" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 13 }}>View all →</Link>
            </div>
            {data.winnings.list.slice(0, 3).map((w) => (
              <div key={w.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{w.matchType.replace("_", " ")}</span>
                <span style={{ fontWeight: 800, fontSize: 16 }}>£{Number(w.prizeAmount).toFixed(2)}</span>
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: w.paymentStatus === "PAID" ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: w.paymentStatus === "PAID" ? "#4ade80" : "#facc15" }}>
                  {w.paymentStatus}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
