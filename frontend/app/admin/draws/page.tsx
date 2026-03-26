"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Draw { id: string; month: number; year: number; drawType: string; isPublished: boolean; numbers: number[] | null; }
interface SimResult { simulatedNumbers: number[]; potentialWinners: unknown[]; }

function DrawsContent() {
  const [draws, setDraws] = useState<Draw[]>([]);
  const [form, setForm] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear(), drawType: "RANDOM" });
  const [publishNums, setPublishNums] = useState<Record<string, string>>({});
  const [simResult, setSimResult] = useState<SimResult | null>(null);
  const [simLoading, setSimLoading] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);

  const load = () => api.get("/draws").then(({ data }) => setDraws(data.data.draws));
  useEffect(() => { load(); }, []);

  const createDraw = async () => {
    setCreateLoading(true);
    try {
      await api.post("/draws", form);
      toast.success("Draw created");
      load();
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed");
    } finally { setCreateLoading(false); }
  };

  const simulate = async () => {
    setSimLoading(true);
    setSimResult(null);
    try {
      const { data } = await api.post("/draws/simulate", form);
      setSimResult(data.data);
    } catch { toast.error("Simulation failed"); }
    finally { setSimLoading(false); }
  };

  const publish = async (id: string) => {
    const raw = publishNums[id];
    if (!raw) return toast.error("Enter 5 numbers");
    const numbers = raw.split(",").map((n) => Number(n.trim())).filter((n) => !isNaN(n));
    if (numbers.length !== 5) return toast.error("Enter exactly 5 numbers separated by commas");
    if (numbers.some((n) => n < 1 || n > 45)) return toast.error("All numbers must be between 1 and 45");
    try {
      await api.post(`/draws/${id}/publish`, { numbers });
      toast.success("Draw published!");
      load();
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to publish");
    }
  };

  const inputStyle: React.CSSProperties = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none" };
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Admin</Link>
        <h1 style={{ fontWeight: 800, fontSize: 18 }}>Draws</h1>
        <span style={{ width: 60 }} />
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 48px" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>Manage Draws</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6 }}>Create, simulate and publish monthly draws</p>
        </div>

        {/* Create draw */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 32px", marginBottom: 40 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Create Monthly Draw</h3>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Month</label>
              <select value={form.month} onChange={(e) => setForm({ ...form, month: Number(e.target.value) })} style={{ ...inputStyle, width: 130 }}>
                {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Year</label>
              <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} style={{ ...inputStyle, width: 110 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Draw Type</label>
              <select value={form.drawType} onChange={(e) => setForm({ ...form, drawType: e.target.value })} style={{ ...inputStyle, width: 150 }}>
                <option value="RANDOM">Random</option>
                <option value="ALGORITHM">Algorithm</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={simulate} disabled={simLoading}
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "12px 24px", borderRadius: 12, cursor: simLoading ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 600 }}>
              {simLoading ? "Simulating..." : "🎲 Simulate"}
            </button>
            <button onClick={createDraw} disabled={createLoading}
              style={{ background: createLoading ? "rgba(255,255,255,0.3)" : "#fff", color: "#000", padding: "12px 28px", borderRadius: 12, cursor: createLoading ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700, border: "none" }}>
              {createLoading ? "Creating..." : "Create Draw"}
            </button>
          </div>

          {/* Simulation result */}
          {simResult && (
            <div style={{ marginTop: 20, background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 14, padding: "16px 20px" }}>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Simulation result</p>
              <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                {simResult.simulatedNumbers.map((n, i) => (
                  <div key={i} style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }}>
                    {n}
                  </div>
                ))}
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{(simResult.potentialWinners as unknown[]).length} potential winners</p>
            </div>
          )}
        </div>

        {/* Draw list */}
        <div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>All Draws ({draws.length})</p>
          {draws.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 0", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 20 }}>
              <p style={{ color: "rgba(255,255,255,0.25)" }}>No draws yet — create one above</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {draws.map((d) => (
                <div key={d.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "22px 28px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: d.isPublished ? 12 : 16 }}>
                    <div>
                      <span style={{ fontWeight: 800, fontSize: 20 }}>{months[d.month - 1]} {d.year}</span>
                      <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginLeft: 12 }}>{d.drawType}</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, background: d.isPublished ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: d.isPublished ? "#4ade80" : "#facc15" }}>
                      {d.isPublished ? "Published" : "Pending"}
                    </span>
                  </div>

                  {d.isPublished && d.numbers && (
                    <div style={{ display: "flex", gap: 8 }}>
                      {d.numbers.map((n, i) => (
                        <div key={i} style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, color: "#4ade80" }}>
                          {n}
                        </div>
                      ))}
                    </div>
                  )}

                  {!d.isPublished && (
                    <div style={{ display: "flex", gap: 10 }}>
                      <input placeholder="Winning numbers e.g. 3, 12, 24, 35, 41"
                        value={publishNums[d.id] ?? ""}
                        onChange={(e) => setPublishNums({ ...publishNums, [d.id]: e.target.value })}
                        style={{ ...inputStyle, flex: 1 }} />
                      <button onClick={() => publish(d.id)}
                        style={{ background: "#fff", color: "#000", padding: "12px 24px", borderRadius: 12, fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
                        Publish
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDrawsPage() {
  return <AuthGuard requireAdmin><DrawsContent /></AuthGuard>;
}
