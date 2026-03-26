"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

interface Props {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function AuthGuard({ children, requireAdmin = false }: Props) {
  const router = useRouter();
  const { isAuthenticated, isAdmin } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.replace("/login");
      return;
    }
    if (requireAdmin && !isAdmin()) {
      router.replace("/dashboard");
    }
  }, []);

  // render nothing until client hydration is complete
  if (!mounted) return null;
  if (!isAuthenticated()) return null;
  if (requireAdmin && !isAdmin()) return null;

  return <>{children}</>;
}
