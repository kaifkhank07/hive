"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";

export default function AdminRootPage() {
  const router = useRouter();
  const { checkAuth } = useAdminAuthStore();

  useEffect(() => {
    checkAuth().then((loggedIn) => {
      if (loggedIn) {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/admin/login");
      }
    });
  }, [checkAuth, router]);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
