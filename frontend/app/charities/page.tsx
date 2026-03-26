"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";

interface Charity { id: string; name: string; description: string | null; isFeatured: boolean; }

export default function CharitiesPage() {
  const [charities, setCharities] = useState<Charity[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get(`/charities${search ? `?search=${search}` : ""}`).then(({ data }) => setCharities(data.data.charities));
  }, [search]);

  const featured = charities.filter((c) => c.isFeatured);
  const rest = charities.filter((c) => !c.isFeatured);

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "var(--font-poppins), -apple-system, sans-serif" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#fff" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 10, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700 }}>Digital Heroes Golf</span>
        </Link>
        <Link href="/dashboard" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 14 }}>Dashboard</Link>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 48px" }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Make a difference</p>
          <h1 style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 16 }}>Our Charities</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, maxWidth: 500 }}>Choose a charity to support. A minimum of 10% of your subscription goes directly to your chosen cause.</p>
        </div>

        <input type="text" placeholder="Search charities..." value={search} onChange={(e) => setSearch(e.target.value)}
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: "12px 20px", color: "#fff", fontSize: 15, outline: "none", width: 320, marginBottom: 48, display: "block" }} />

        {featured.length > 0 && !search && (
          <div style={{ marginBottom: 48 }}>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>⭐ Featured</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {featured.map((c) => (
                <Link key={c.id} href={`/charities/${c.id}`} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 24, padding: 36, textDecoration: "none", color: "#fff", display: "block" }}>
                  <span style={{ background: "#fff", color: "#000", fontSize: 10, fontWeight: 900, padding: "4px 12px", borderRadius: 100, display: "inline-block", marginBottom: 20 }}>Featured</span>
                  <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>{c.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{c.description ?? "Supporting communities through golf."}</p>
                  <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, marginTop: 20 }}>Learn more →</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {rest.map((c) => (
            <Link key={c.id} href={`/charities/${c.id}`} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 28, textDecoration: "none", color: "#fff", display: "block" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{c.name}</h3>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.6 }}>{c.description ?? "No description available."}</p>
              <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, marginTop: 16 }}>Select →</p>
            </Link>
          ))}
          {charities.length === 0 && (
            <p style={{ color: "rgba(255,255,255,0.25)", gridColumn: "1/-1", textAlign: "center", padding: "64px 0" }}>
              {search ? `No charities found for "${search}"` : "No charities listed yet."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
