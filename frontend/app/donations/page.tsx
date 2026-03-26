"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Charity { id: string; name: string; }
interface Donation { id: string; amount: string; status: string; createdAt: string; charityId: string; }

function DonationsContent() {
  const [charities, setCharities] = useState<Charity[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [form, setForm] = useState({ charityId: "", amount: "" });
  const [loading, setLoading] = useState(false);

  const loadDonations = () => api.get("/donations/me").then(({ data }) => setDonations(data.data.donations));

  useEffect(() => {
    api.get("/charities").then(({ data }) => setCharities(data.data.charities));
    loadDonations();
  }, []);

  const donate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.charityId || !form.amount) return toast.error("Select charity and enter amount");
    setLoading(true);
    try {
      await api.post("/donations", { charityId: form.charityId, amount: Number(form.amount) });
      toast.success("Donation submitted! 🙏");
      setForm({ charityId: "", amount: "" });
      loadDonations();
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed");
    } finally { setLoading(false); }
  };

  const charityName = (id: string) => charities.find((c) => c.id === id)?.name ?? "Unknown";
  const totalDonated = donations.reduce((sum, d) => sum + Number(d.amount), 0);

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 14, padding: "14px 16px", color: "#fff", fontSize: 15, outline: "none",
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

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "64px 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Give more</p>
          <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 12 }}>Donations</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16 }}>Make an independent donation to any charity — not tied to your subscription.</p>
        </div>

        {/* Total donated */}
        {totalDonated > 0 && (
          <div style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)", borderRadius: 18, padding: "20px 24px", marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Total donated</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: "#4ade80" }}>£{totalDonated.toFixed(2)}</span>
          </div>
        )}

        {/* Donate form */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 24, padding: 32, marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Make a Donation</h2>
          <form onSubmit={donate} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Charity</label>
              <select value={form.charityId} onChange={(e) => setForm({ ...form, charityId: e.target.value })}
                style={{ ...inputStyle, width: "100%" }}>
                <option value="" className="text-white">Select a charity</option>
                {charities.map((c) => <option key={c.id} value={c.id} className="text-black">{c.name}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Amount</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", fontSize: 16 }}>£</span>
                <input type="number" min="1" step="0.01" placeholder="0.00"
                  value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  style={{ ...inputStyle, width: "100%", paddingLeft: 36, boxSizing: "border-box" }} />
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ width: "100%", background: loading ? "rgba(255,255,255,0.4)" : "#fff", color: "#000", padding: "16px", borderRadius: 14, fontWeight: 800, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer", marginTop: 8 }}>
              {loading ? "Processing..." : "Donate Now →"}
            </button>
          </form>
        </div>

        {/* History */}
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Donation History</h2>
          {donations.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 18 }}>
              <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 15 }}>No donations yet</p>
              <p style={{ color: "rgba(255,255,255,0.15)", fontSize: 13, marginTop: 6 }}>Your donations will appear here</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {donations.map((d) => (
                <div key={d.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "16px 20px" }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 3 }}>{charityName(d.charityId)}</p>
                    <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{new Date(d.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 800, fontSize: 20, marginBottom: 4 }}>£{Number(d.amount).toFixed(2)}</p>
                    <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: d.status === "PAID" ? "rgba(74,222,128,0.12)" : "rgba(250,204,21,0.12)", color: d.status === "PAID" ? "#4ade80" : "#facc15" }}>
                      {d.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DonationsPage() {
  return <AuthGuard><DonationsContent /></AuthGuard>;
}
