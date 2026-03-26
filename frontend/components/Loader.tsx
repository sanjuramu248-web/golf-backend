"use client";

export default function Loader({ text = "Loading..." }: { text?: string }) {
  return (
    <div style={{ minHeight: "100vh", background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
      <div style={{ position: "relative", width: 48, height: 48 }}>
        <div style={{
          width: 48, height: 48, borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.08)",
          borderTop: "3px solid #fff",
          animation: "spin 0.8s linear infinite",
        }} />
      </div>
      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14 }}>{text}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
