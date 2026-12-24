"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "@/components/admin/layout/AdminShell";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, isInitialized, checkAuth } = useAdminAuthStore();

  useEffect(() => {
    let isMounted = true;

    async function verify() {
      const isLogged = await checkAuth();
      if (!isMounted) return;
      if (!isLogged) {
        router.replace("/admin/login");
      }
    }

    verify();

    return () => {
      isMounted = false;
    };
  }, [checkAuth, router]);

  if (isInitialized && !isAuthenticated) {
    return null;
  }

  return (
    <>
      {!isInitialized && (
        <div className="fixed inset-0 z-50 min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-400 flex items-center justify-center font-extrabold text-lg shadow-lg shadow-amber-500/30 animate-pulse">
            H
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-slate-400 uppercase">
            Verifying Admin Session…
          </p>
        </div>
      )}

      {isAuthenticated ? (
        <AdminShell>{children}</AdminShell>
      ) : (
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
      )}
    </>
  );
}
