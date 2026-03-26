"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AuthGuard from "@/components/AuthGuard";

interface Charity { id: string; name: string; description: string | null; isFeatured: boolean; }
interface EventForm { title: string; eventDate: string; }

function CharitiesContent() {
  const [charities, setCharities] = useState<Charity[]>([]);
  const [form, setForm] = useState({ name: "", description: "", image: "", isFeatured: false });
  const [eventForms, setEventForms] = useState<Record<string, EventForm>>({});
  const [creating, setCreating] = useState(false);

  const load = () => api.get("/charities").then(({ data }) => setCharities(data.data.charities));
  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!form.name) return toast.error("Name required");
    setCreating(true);
    try {
      await api.post("/charities", { name: form.name, description: form.description || undefined, image: form.image || undefined, isFeatured: form.isFeatured });
      toast.success("Charity created");
      setForm({ name: "", description: "", image: "", isFeatured: false });
      load();
    } catch { toast.error("Failed"); }
    finally { setCreating(false); }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this charity?")) return;
    try { await api.delete(`/charities/${id}`); toast.success("Deleted"); load(); }
    catch { toast.error("Failed"); }
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    try { await api.patch(`/charities/${id}`, { isFeatured: !current }); load(); }
    catch { toast.error("Failed"); }
  };

  const addEvent = async (charityId: string) => {
    const ev = eventForms[charityId];
    if (!ev?.title || !ev?.eventDate) return toast.error("Title and date required");
    try {
      await api.post(`/charities/${charityId}/events`, { title: ev.title, eventDate: new Date(ev.eventDate).toISOString() });
      toast.success("Event added");
      setEventForms((p) => ({ ...p, [charityId]: { title: "", eventDate: "" } }));
    } catch { toast.error("Failed"); }
  };

  const inputStyle: React.CSSProperties = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none" };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)", zIndex: 40 }}>
        <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>← Admin</Link>
        <h1 style={{ fontWeight: 800, fontSize: 18 }}>Charities</h1>
        <span style={{ width: 60 }} />
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 48px" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>Manage Charities</h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 6 }}>{charities.length} charities listed</p>
        </div>

        {/* Create form */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 32px", marginBottom: 40 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Add New Charity</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <input placeholder="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
            <input placeholder="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} style={inputStyle} />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ ...inputStyle, width: "100%", resize: "none", marginBottom: 12, boxSizing: "border-box" }} rows={2} />
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              Featured
            </label>
            <button onClick={create} disabled={creating}
              style={{ background: creating ? "rgba(255,255,255,0.3)" : "#fff", color: "#000", padding: "10px 24px", borderRadius: 12, fontWeight: 700, fontSize: 14, border: "none", cursor: creating ? "not-allowed" : "pointer" }}>
              {creating ? "Creating..." : "Create Charity"}
            </button>
          </div>
        </div>

        {/* Charity list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {charities.map((c) => (
            <div key={c.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "24px 28px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontWeight: 800, fontSize: 18 }}>{c.name}</span>
                    {c.isFeatured && <span style={{ background: "#fff", color: "#000", fontSize: 10, fontWeight: 900, padding: "3px 10px", borderRadius: 100 }}>Featured</span>}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>{c.description ?? "No description"}</p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => toggleFeatured(c.id, c.isFeatured)}
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)", padding: "6px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12 }}>
                    {c.isFeatured ? "Unfeature" : "Feature"}
                  </button>
                  <button onClick={() => remove(c.id)}
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171", padding: "6px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12 }}>
                    Delete
                  </button>
                </div>
              </div>

              {/* Add event */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16, marginTop: 4 }}>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Add Event</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <input placeholder="Event title" value={eventForms[c.id]?.title ?? ""}
                    onChange={(e) => setEventForms((p) => ({ ...p, [c.id]: { ...p[c.id]!, title: e.target.value } }))}
                    style={{ ...inputStyle, flex: 1 }} />
                  <input type="date" value={eventForms[c.id]?.eventDate ?? ""}
                    onChange={(e) => setEventForms((p) => ({ ...p, [c.id]: { ...p[c.id]!, eventDate: e.target.value } }))}
                    style={{ ...inputStyle, width: 160 }} />
                  <button onClick={() => addEvent(c.id)}
                    style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "10px 18px", borderRadius: 12, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminCharitiesPage() {
  return <AuthGuard requireAdmin><CharitiesContent /></AuthGuard>;
}
