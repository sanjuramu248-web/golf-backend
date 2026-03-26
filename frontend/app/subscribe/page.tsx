"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";

interface Plan { id: string; name: string; type: string; price: string; description: string; }

function SubscribeContent() {
  const router = useRouter();
  const params = useSearchParams();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    api.get("/plans").then(({ data }) => {
      setPlans(data.data.plans);
      if (data.data.plans.length > 0) setSelected(data.data.plans[0].type);
    });

    const sessionId = params.get("session_id");
    if (sessionId) {
      setVerifying(true);
      api.post("/subscriptions/verify", { sessionId })
        .then(() => { toast.success("Subscription activated! Welcome aboard 🎉"); router.push("/dashboard"); })
        .catch(() => { toast.error("Could not verify payment"); setVerifying(false); });
    }
  }, [params, router]);

  const handleSubscribe = async () => {
    if (!selected) return toast.error("Select a plan");
    setLoading(true);
    try {
      const { data } = await api.post("/subscriptions", { plan: selected });
      window.location.href = data.data.checkoutUrl;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed";
      toast.error(msg);
      setLoading(false);
    }
  };

  if (verifying) {
    return (
      <div style={{ minHeight: "100vh", background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
          <p style={{ color: "rgba(255,255,255,0.5)" }}>Activating your subscription...</p>
        </div>
      </div>
    );
  }

  const selectedPlan = plans.find((p) => p.type === selected);
  const features = ["Monthly prize draws", "Score tracking (1–45)", "Charity contribution", "Winner verification"];

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "inherit" }}>
      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 40px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#fff" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontSize: 11, fontWeight: 900 }}>DH</span>
          </div>
          <span style={{ fontWeight: 700 }}>Digital Heroes Golf</span>
        </Link>
        <Link href="/login" style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, textDecoration: "none" }}>
          Already a member? Login
        </Link>
      </nav>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "60px 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
            Choose your plan
          </p>
          <h1 style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.05, marginBottom: 16 }}>
            Start playing<br />with purpose
          </h1>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16 }}>
            Subscribe to enter monthly draws and support charity.
          </p>
        </div>

        {/* Plan cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          {plans.map((plan) => (
            <button key={plan.id} onClick={() => setSelected(plan.type)}
              style={{
                textAlign: "left", padding: 28, borderRadius: 24, cursor: "pointer",
                border: selected === plan.type ? "2px solid #fff" : "2px solid rgba(255,255,255,0.15)",
                background: selected === plan.type ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
                color: "#fff", position: "relative", transition: "all 0.2s",
              }}>
              {plan.type === "YEARLY" && (
                <div style={{ position: "absolute", top: 16, right: 16, background: "#fff", color: "#000", fontSize: 10, fontWeight: 900, padding: "4px 10px", borderRadius: 20 }}>
                  SAVE 17%
                </div>
              )}
              <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>£{Number(plan.price).toFixed(2)}</div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginBottom: 16 }}>
                /{plan.type === "MONTHLY" ? "month" : "year"}
              </div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{plan.name}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.5, marginBottom: 20 }}>{plan.description}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
                    <span style={{ color: "#4ade80", fontSize: 11 }}>✓</span> {f}
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Selected summary */}
        {selectedPlan && (
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "16px 20px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Selected plan</p>
              <p style={{ fontWeight: 700 }}>{selectedPlan.name} — £{Number(selectedPlan.price).toFixed(2)}/{selectedPlan.type === "MONTHLY" ? "mo" : "yr"}</p>
            </div>
            <div style={{ textAlign: "right", color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
              <p>Min 10% to charity</p>
              <p>Cancel anytime</p>
            </div>
          </div>
        )}

        {/* CTA */}
        <button onClick={handleSubscribe} disabled={loading || !selected}
          style={{
            width: "100%", background: loading || !selected ? "rgba(255,255,255,0.3)" : "#fff",
            color: "#000", padding: "18px 0", borderRadius: 16, fontWeight: 900, fontSize: 18,
            border: "none", cursor: loading || !selected ? "not-allowed" : "pointer", transition: "all 0.2s",
          }}>
          {loading ? "Redirecting to Stripe..." : "Subscribe Now →"}
        </button>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 12, marginTop: 12 }}>
          🔒 Secure payment via Stripe · No hidden fees · Cancel anytime
        </p>
      </div>
    </div>
  );
}

export default function SubscribePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.3)" }}>Loading...</div>}>
      <SubscribeContent />
    </Suspense>
  );
}
