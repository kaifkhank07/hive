"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
  lastLoginAt: string | null;
}

interface AdminAuthContextValue {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  isLoading: boolean;
  error: string | null;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
}

interface AuthApiResponse {
  success: boolean;
  message?: string;
  data?: {
    admin: AdminUser;
  };
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAuth = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch("/api/admin/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });
      const json = (await res.json().catch(() => null)) as AuthApiResponse | null;

      if (res.ok && json?.success && json.data?.admin) {
        setAdmin(json.data.admin);
        setIsInitialized(true);
        return true;
      }

      setAdmin(null);
      setIsInitialized(true);
      return false;
    } catch {
      setAdmin(null);
      setIsInitialized(true);
      return false;
    }
  }, []);

  const login = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ success: boolean; message?: string }> => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/admin/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        });

        const json = (await res.json().catch(() => null)) as AuthApiResponse | null;

        if (res.ok && json?.success && json.data?.admin) {
          setAdmin(json.data.admin);
          setIsInitialized(true);
          setIsLoading(false);
          return { success: true };
        }

        const message = json?.message || "Invalid email or password.";
        setError(message);
        setIsLoading(false);
        return { success: false, message };
      } catch {
        const message = "Unable to connect to the authentication service.";
        setError(message);
        setIsLoading(false);
        return { success: false, message };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetch("/api/admin/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Proceed with client state cleanup even if request fails
    } finally {
      setAdmin(null);
      setError(null);
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      isInitialized,
      isLoading,
      error,
      login,
      logout,
      checkAuth,
      clearError,
    }),
    [admin, isInitialized, isLoading, error, login, logout, checkAuth, clearError]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuthStore(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuthStore must be used within AdminAuthProvider");
  }
  return ctx;
}
