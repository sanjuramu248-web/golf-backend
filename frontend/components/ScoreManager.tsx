"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";

interface Score { id: string; score: number; playedAt: string; }

export default function ScoreManager({ scores, onUpdate }: { scores: Score[]; onUpdate: () => void }) {
  const [newScore, setNewScore] = useState("");
  const [newDate, setNewDate] = useState(new Date().toISOString().split("T")[0] ?? "");
  const [loading, setLoading] = useState(false);

  const addScore = async () => {
    if (!newScore || !newDate) return toast.error("Enter score and date");
    const val = Number(newScore);
    if (val < 1 || val > 45) return toast.error("Score must be 1–45 (Stableford)");
    setLoading(true);
    try {
      await api.post("/scores", { score: val, playedAt: new Date(newDate).toISOString() });
      toast.success("Score added");
      setNewScore("");
      onUpdate();
    } catch { toast.error("Failed to add score"); }
    finally { setLoading(false); }
  };

  const deleteScore = async (id: string) => {
    try {
      await api.delete(`/scores/${id}`);
      toast.success("Score removed");
      onUpdate();
    } catch { toast.error("Failed"); }
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 14, padding: "10px 14px", color: "#fff", fontSize: 14, outline: "none",
  };

  return (
    <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 24, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Golf Scores</p>
          <p style={{ fontWeight: 700, fontSize: 16 }}>Last 5 Stableford scores</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <span style={{ fontSize: 28, fontWeight: 900 }}>{scores.length}</span>
          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 16 }}>/5</span>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 12 }}>logged</p>
        </div>
      </div>

      {/* Add score row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input type="number" min={1} max={45} placeholder="Score (1–45)"
          value={newScore} onChange={(e) => setNewScore(e.target.value)}
          style={{ ...inputStyle, width: 130, textAlign: "center", fontWeight: 700 }} />
        <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)}
          style={{ ...inputStyle, flex: 1 }} />
        <button onClick={addScore} disabled={loading}
          style={{ background: loading ? "rgba(255,255,255,0.3)" : "#fff", color: "#000", padding: "10px 20px", borderRadius: 14, fontWeight: 700, fontSize: 14, border: "none", cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "..." : "Add"}
        </button>
      </div>

      {/* Score list */}
      {scores.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 16 }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 14 }}>No scores yet — add your first above</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {scores.map((s, i) => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: "12px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, width: 16 }}>{i + 1}</span>
                <span style={{ fontSize: 26, fontWeight: 900 }}>{s.score}</span>
                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 12 }}>pts</span>
              </div>
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>
                {new Date(s.playedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <button onClick={() => deleteScore(s.id)}
                style={{ color: "rgba(255,255,255,0.2)", background: "none", border: "none", cursor: "pointer", fontSize: 12, padding: "4px 8px", borderRadius: 8 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f87171")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.2)")}>
                Remove
              </button>
            </div>
          ))}
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, textAlign: "center", marginTop: 4 }}>
            New scores replace the oldest · Range: 1–45
          </p>
        </div>
      )}
    </div>
  );
}
