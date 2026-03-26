"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

interface Charity { id: string; name: string; description: string | null; image: string | null; isFeatured: boolean; }
interface Event { id: string; title: string; description: string | null; eventDate: string; }

export default function CharityDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [charity, setCharity] = useState<Charity | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [contribution, setContribution] = useState(10);
  const [selecting, setSelecting] = useState(false);

  useEffect(() => {
    api.get(`/charities/${id}`).then(({ data }) => {
      setCharity(data.data.charity);
      setEvents(data.data.events ?? []);
    });
  }, [id]);

  const selectCharity = async () => {
    if (!isAuthenticated()) { router.push("/login"); return; }
    setSelecting(true);
    try {
      await api.post("/charities/select", { charityId: id, contributionPercent: contribution });
      toast.success("Charity selected!");
      router.push("/dashboard");
    } catch { toast.error("Failed to select charity"); }
    finally { setSelecting(false); }
  };

  if (!charity) return (
    <div style={{ minHeight: "100vh", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.3)" }}>
      Loading...
    </div>
  );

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
        <Link href="/charities" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← All Charities</Link>
      </nav>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "64px 48px" }}>
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          {charity.isFeatured && (
            <span style={{ background: "#fff", color: "#000", fontSize: 11, fontWeight: 800, padding: "4px 14px", borderRadius: 100, display: "inline-block", marginBottom: 20 }}>
              ⭐ Featured Charity
            </span>
          )}
          <h1 style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 20 }}>{charity.name}</h1>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 18, lineHeight: 1.8 }}>{charity.description}</p>
        </div>

        {/* Select charity card */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 32, marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Support this charity</h2>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                Contribution %
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input
                  type="number" min={10} max={100} value={contribution}
                  onChange={(e) => setContribution(Math.max(10, Math.min(100, Number(e.target.value))))}
                  style={{ width: 80, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 14px", color: "#fff", fontSize: 16, fontWeight: 700, outline: "none", textAlign: "center" }}
                />
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>% of your subscription · Min 10%</span>
              </div>
            </div>
          </div>

          {/* Contribution slider */}
          <input
            type="range" min={10} max={100} value={contribution}
            onChange={(e) => setContribution(Number(e.target.value))}
            style={{ width: "100%", marginBottom: 24, accentColor: "#fff" }}
          />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, padding: "16px 20px", background: "rgba(255,255,255,0.04)", borderRadius: 14 }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Your contribution</span>
            <span style={{ fontWeight: 800, fontSize: 18 }}>{contribution}%</span>
          </div>

          <button onClick={selectCharity} disabled={selecting}
            style={{ width: "100%", background: selecting ? "rgba(255,255,255,0.4)" : "#fff", color: "#000", padding: "16px", borderRadius: 14, fontWeight: 800, fontSize: 16, border: "none", cursor: selecting ? "not-allowed" : "pointer" }}>
            {selecting ? "Selecting..." : `Select ${charity.name} →`}
          </button>

          {!isAuthenticated() && (
            <p style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 13, marginTop: 12 }}>
              You&apos;ll be asked to log in first
            </p>
          )}
        </div>

        {/* Events */}
        {events.length > 0 && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20 }}>Upcoming Events</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {events.map((ev) => (
                <div key={ev.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "20px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{ev.title}</span>
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, whiteSpace: "nowrap", marginLeft: 16 }}>
                      {new Date(ev.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                  {ev.description && <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{ev.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
