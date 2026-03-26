"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth.store";

export default function HomeNav() {
  const { isAuthenticated, isAdmin, user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const authed = mounted && isAuthenticated();

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)" }}>
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff" }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#000", fontSize: 11, fontWeight: 900 }}>DH</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: 15 }}>Digital Heroes Golf</span>
      </Link>

      <div style={{ display: "flex", gap: 32, fontSize: 14 }}>
        <Link href="/charities" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Charities</Link>
        <a href="#how-it-works" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>How It Works</a>
        <a href="#prizes" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Prizes</a>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {authed ? (
          <>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
              {user?.name ?? user?.email?.split("@")[0]}
            </span>
            <Link
              href={isAdmin() ? "/admin" : "/dashboard"}
              style={{ background: "#fff", color: "#000", padding: "10px 20px", borderRadius: 100, fontWeight: 700, fontSize: 14, textDecoration: "none" }}
            >
              Dashboard →
            </Link>
          </>
        ) : (
          <>
            <Link href="/login" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 14 }}>Login</Link>
            <Link href="/register" style={{ background: "#fff", color: "#000", padding: "10px 20px", borderRadius: 100, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
