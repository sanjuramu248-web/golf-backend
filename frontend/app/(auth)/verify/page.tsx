"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

function VerifyContent() {
  const params = useSearchParams();
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    const token = params.get("token");
    if (!token) { setStatus("error"); setErrMsg("No token in URL"); return; }

    api.post("/auth/verify-email", { token })
      .then(({ data }) => {
        const { accessToken, refreshToken } = data.data;
        // fetch real user then store
        api.get("/auth/me", { headers: { Authorization: `Bearer ${accessToken}` } })
          .then(({ data: me }) => setAuth(me.data.user, accessToken, refreshToken))
          .catch(() => {});
        setStatus("success");
        setTimeout(() => router.push("/subscribe"), 2000);
      })
      .catch((err) => {
        setErrMsg(err?.response?.data?.message ?? "Verification failed");
        setStatus("error");
      });
  }, [params, router, setAuth]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center max-w-sm px-4">
        {status === "loading" && <p className="text-white/60 text-lg">Verifying your email...</p>}
        {status === "success" && (
          <>
            <div className="text-6xl mb-6">✅</div>
            <h2 className="text-2xl font-bold mb-2">Email verified!</h2>
            <p className="text-white/60">Redirecting to subscription...</p>
          </>
        )}
        {status === "error" && (
          <>
            <div className="text-6xl mb-6">❌</div>
            <h2 className="text-2xl font-bold mb-2">Verification failed</h2>
            <p className="text-white/60 mb-2">{errMsg}</p>
            <p className="text-white/40 text-sm mb-6">The link may have expired. Request a new one.</p>
            <button onClick={() => router.push("/register")} className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors">
              Back to Register
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
