import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, registerRequest } from "../api/authApi";
import { TOKEN_KEY, USER_KEY } from "../utils/constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initialising, setInitialising] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Restore session on first load
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_KEY);
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } finally {
      setInitialising(false);
    }
  }, []);

  const persistSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    if (nextToken) localStorage.setItem(TOKEN_KEY, nextToken);
    if (nextUser) localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  }, []);

  const login = useCallback(
    async (credentials) => {
      setLoading(true);
      setError("");
      try {
        const data = await loginRequest(credentials);
        const nextUser = data.user || data.data || { email: credentials.email };
        persistSession(nextUser, data.token || data.accessToken);
        return { success: true };
      } catch (err) {
        // Demo fallback so the UI is reviewable without a running backend.
        if (!err.status) {
          const demoUser = { _id: "demo-user", name: "Demo Tourist", email: credentials.email, role: "tourist" };
          persistSession(demoUser, "demo-token");
          return { success: true, demo: true };
        }
        setError(err.message);
        return { success: false, message: err.message };
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      setError("");
      try {
        const data = await registerRequest(payload);
        const nextUser = data.user || data.data || { name: payload.name, email: payload.email };
        if (data.token || data.accessToken) persistSession(nextUser, data.token || data.accessToken);
        return { success: true, requiresLogin: !(data.token || data.accessToken) };
      } catch (err) {
        if (!err.status) {
          const demoUser = { _id: "demo-user", name: payload.name, email: payload.email, role: "tourist" };
          persistSession(demoUser, "demo-token");
          return { success: true, demo: true };
        }
        setError(err.message);
        return { success: false, message: err.message };
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      initialising,
      loading,
      error,
      login,
      register,
      logout,
      setError,
    }),
    [user, token, initialising, loading, error, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
