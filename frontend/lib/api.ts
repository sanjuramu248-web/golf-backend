import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
});

// attach access token to every request
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// auto-refresh on 401, logout if refresh also fails
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;

    if (err.response?.status === 401 && !original._retry && typeof window !== "undefined") {
      original._retry = true;
      const refresh = localStorage.getItem("refreshToken");

      if (refresh) {
        try {
          const { data } = await axios.post(
            `${api.defaults.baseURL}/auth/refresh`,
            { token: refresh }
          );
          const newToken = data.data.accessToken;
          localStorage.setItem("accessToken", newToken);
          original.headers.Authorization = `Bearer ${newToken}`;
          return api(original);
        } catch {
          // refresh failed — clear everything and redirect to login
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("auth-storage");
          window.location.href = "/login";
        }
      } else {
        // no refresh token — redirect to login
        window.location.href = "/login";
      }
    }

    return Promise.reject(err);
  }
);

export default api;
