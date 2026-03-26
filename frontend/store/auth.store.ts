"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  name: string | null;
  email: string;
  role: "USER" | "ADMIN";
  isEmailVerified: boolean;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (user: User, accessToken: string, refreshToken: string) => void;
  clearAuth: () => void;
  isAdmin: () => boolean;
  isAuthenticated: () => boolean;
}

// decode JWT payload without a library
function decodeJwt(token: string): { exp?: number } | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const decoded = decodeJwt(token);
  if (!decoded?.exp) return true;
  // exp is in seconds, Date.now() in ms
  return decoded.exp * 1000 < Date.now();
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      setAuth: (user, accessToken, refreshToken) => {
        set({ user, accessToken, refreshToken });
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
      },

      clearAuth: () => {
        set({ user: null, accessToken: null, refreshToken: null });
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      },

      isAdmin: () => get().user?.role === "ADMIN",

      // returns true only if access token exists and is not expired
      // if access token expired but refresh token is valid, still considered authenticated
      // (api interceptor will auto-refresh)
      isAuthenticated: () => {
        const { accessToken, refreshToken } = get();
        if (!accessToken) return false;
        if (!isTokenExpired(accessToken)) return true;
        // access token expired — check if refresh token is still valid
        if (refreshToken && !isTokenExpired(refreshToken)) return true;
        // both expired — clear and return false
        get().clearAuth();
        return false;
      },
    }),
    {
      name: "auth-storage",
      // only persist these fields
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
);
