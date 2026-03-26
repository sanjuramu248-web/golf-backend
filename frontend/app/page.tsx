import Link from "next/link";
import HomeNav from "@/components/HomeNav";

const s = {
  page: { minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "var(--font-poppins), -apple-system, sans-serif" } as React.CSSProperties,
  nav: { position: "fixed" as const, top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)" },
  logo: { display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff" },
  logoBadge: { width: 30, height: 30, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" },
  navLinks: { display: "flex", gap: 32, fontSize: 14, color: "rgba(255,255,255,0.5)" },
  navRight: { display: "flex", alignItems: "center", gap: 16 },
  btnPrimary: { background: "#fff", color: "#000", padding: "10px 20px", borderRadius: 100, fontWeight: 700, fontSize: 14, textDecoration: "none", display: "inline-block" },
  btnOutline: { border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "14px 32px", borderRadius: 100, fontWeight: 600, fontSize: 16, textDecoration: "none", display: "inline-block" },
};

export default function HomePage() {
  return (
    <main style={s.page}>
      {/* Nav */}
      <HomeNav />

      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", fontSize: 13, padding: "8px 16px", borderRadius: 100, marginBottom: 40 }}>
          <span style={{ width: 6, height: 6, background: "#4ade80", borderRadius: "50%", display: "inline-block" }} />
          Monthly draws now live · Join 500+ golfers
        </div>

        <h1 style={{ fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.03em", marginBottom: 28, maxWidth: 800 }}>
          Golf that<br />
          <span style={{ background: "linear-gradient(135deg, #fff 0%, #666 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            changes lives.
          </span>
        </h1>

        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.45)", maxWidth: 520, lineHeight: 1.7, marginBottom: 40 }}>
          Subscribe. Enter your scores. Win monthly prizes.<br />
          Every subscription supports a charity you choose.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 80 }}>
          <Link href="/register" style={{ background: "#fff", color: "#000", padding: "16px 36px", borderRadius: 100, fontWeight: 800, fontSize: 16, textDecoration: "none" }}>
            Start Your Subscription →
          </Link>
          <Link href="/charities" style={s.btnOutline}>Explore Charities</Link>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 48, maxWidth: 560, width: "100%" }}>
          {[
            { value: "£40K+", label: "Prize pool distributed" },
            { value: "12", label: "Charities supported" },
            { value: "500+", label: "Active subscribers" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 4 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" style={{ padding: "120px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Simple process</p>
          <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-0.02em" }}>How it works</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { step: "01", icon: "💳", title: "Subscribe", desc: "Choose monthly (£9.99) or yearly (£99.99). A portion goes directly to your chosen charity." },
            { step: "02", icon: "⛳", title: "Enter Scores", desc: "Log your last 5 Stableford scores (1–45). Your scores become your draw numbers." },
            { step: "03", icon: "🏆", title: "Win Prizes", desc: "Monthly draws with 3, 4, and 5-number matches. Jackpot rolls over if unclaimed." },
          ].map((item) => (
            <div key={item.step} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 36 }}>
              <div style={{ fontSize: 36, marginBottom: 20 }}>{item.icon}</div>
              <div style={{ color: "rgba(255,255,255,0.15)", fontSize: 12, fontFamily: "monospace", marginBottom: 8 }}>{item.step}</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>{item.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.7, fontSize: 15 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Prize pool */}
      <section id="prizes" style={{ padding: "120px 48px", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Prize distribution</p>
            <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-0.02em" }}>Every subscription<br />builds the pool</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { match: "5 Numbers", share: "40%", label: "Jackpot", note: "Rolls over if unclaimed", bg: "rgba(234,179,8,0.08)" },
              { match: "4 Numbers", share: "35%", label: "Second Prize", note: "Split among winners", bg: "rgba(99,102,241,0.08)" },
              { match: "3 Numbers", share: "25%", label: "Third Prize", note: "Split among winners", bg: "rgba(34,197,94,0.08)" },
            ].map((tier) => (
              <div key={tier.match} style={{ background: tier.bg, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 36, textAlign: "center" }}>
                <div style={{ fontSize: 52, fontWeight: 900, marginBottom: 8 }}>{tier.share}</div>
                <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{tier.match}</div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginBottom: 16 }}>{tier.label}</div>
                <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>{tier.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity */}
      <section style={{ padding: "120px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Charity first</p>
            <h2 style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 24 }}>Your game.<br />Their future.</h2>
            <p style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: 16, fontSize: 16 }}>
              At least 10% of every subscription goes to a charity you choose. Increase your contribution anytime, or make independent donations.
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: 32, fontSize: 16 }}>
              Browse our charity directory — each with a full profile, upcoming golf events, and impact stories.
            </p>
            <Link href="/charities" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "14px 28px", borderRadius: 100, fontWeight: 600, fontSize: 15, textDecoration: "none", display: "inline-block" }}>
              Browse Charities →
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { cat: "Education", icon: "📚" },
              { cat: "Health", icon: "❤️" },
              { cat: "Environment", icon: "🌱" },
              { cat: "Community", icon: "🤝" },
            ].map((c) => (
              <div key={c.cat} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 28 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{c.cat}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 4 }}>Charities available</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "120px 48px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.05, marginBottom: 24 }}>
            Ready to play<br />with purpose?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 40, fontSize: 18 }}>
            Join hundreds of golfers making a difference every month.
          </p>
          <Link href="/register" style={{ background: "#fff", color: "#000", padding: "20px 48px", borderRadius: 100, fontWeight: 900, fontSize: 18, textDecoration: "none", display: "inline-block" }}>
            Subscribe Now
          </Link>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, marginTop: 16 }}>
            From £9.99/month · Cancel anytime · Secure via Stripe
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 9, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 14 }}>Digital Heroes Golf</span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["Charities", "/charities"], ["Subscribe", "/subscribe"], ["Login", "/login"]].map(([label, href]) => (
            <Link key={href} href={href} style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: 14 }}>{label}</Link>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>© 2026 Digital Heroes · digitalheroes.co.in</p>
      </footer>
    </main>
  );
}
