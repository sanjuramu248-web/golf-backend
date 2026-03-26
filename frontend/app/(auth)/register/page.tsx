"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) router.replace("/dashboard");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      setDone(true);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Registration failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">📧</div>
          <h2 className="text-3xl font-black mb-3">Check your inbox</h2>
          <p className="text-white/50 mb-2">We sent a verification link to</p>
          <p className="font-bold text-lg mb-8">{form.email}</p>
          <p className="text-white/40 text-sm mb-8">Click the link in the email to verify your account and get started.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => router.push("/login")}
              className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-colors">
              Go to Login
            </button>
            <button onClick={async () => {
              try {
                await api.post("/auth/resend-verification", { email: form.email });
                toast.success("Verification email resent!");
              } catch { toast.error("Failed to resend"); }
            }} className="border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/8 transition-colors">
              Resend Email
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">
              <span className="text-black text-xs font-black">DH</span>
            </div>
            <span className="font-bold">Digital Heroes Golf</span>
          </Link>
          <h1 className="text-3xl font-black mb-2">Create account</h1>
          <p className="text-white/40">Join hundreds of golfers making a difference</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block uppercase tracking-wider">Name</label>
            <input type="text" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/6 border border-white/15 rounded-2xl px-4 py-3.5 text-white placeholder-white/25 focus:outline-none focus:border-white/40 transition-colors"
              placeholder="Your name" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block uppercase tracking-wider">Email</label>
            <input type="email" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-white/6 border border-white/15 rounded-2xl px-4 py-3.5 text-white placeholder-white/25 focus:outline-none focus:border-white/40 transition-colors"
              placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block uppercase tracking-wider">Password</label>
            <input type="password" required minLength={8} value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-white/6 border border-white/15 rounded-2xl px-4 py-3.5 text-white placeholder-white/25 focus:outline-none focus:border-white/40 transition-colors"
              placeholder="Min 8 characters" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-white text-black py-4 rounded-2xl font-black hover:bg-white/90 transition-all hover:scale-[1.01] disabled:opacity-50 disabled:scale-100 mt-2">
            {loading ? "Creating account..." : "Create Account →"}
          </button>
        </form>

        <p className="text-center text-white/40 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-white hover:underline font-semibold">Sign in</Link>
        </p>

        <p className="text-center text-white/25 text-xs mt-4">
          By registering you agree to our terms. Min 10% of subscription goes to charity.
        </p>
      </div>
    </div>
  );
}
