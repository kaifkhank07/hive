"use client";

import React, { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import { AdminMobileBar } from "./AdminMobileNav";
import AdminCommandPalette from "./AdminCommandPalette";
import { adminNav } from "@/lib/admin-nav";

const SIDEBAR_MINI_KEY = "hive_sidebar_mini";
const SIDEBAR_MINI_EVENT = "hive-sidebar-mini-change";

function subscribeMini(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SIDEBAR_MINI_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SIDEBAR_MINI_EVENT, callback);
  };
}

function getMiniSnapshot(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_MINI_KEY) === "1";
  } catch {
    return false;
  }
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const mini = useSyncExternalStore(subscribeMini, getMiniSnapshot, () => false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleToggleMini = () => {
    const next = !mini;
    try {
      localStorage.setItem(SIDEBAR_MINI_KEY, next ? "1" : "0");
      window.dispatchEvent(new Event(SIDEBAR_MINI_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const currentTitle =
    adminNav.find((item) => item.href === pathname)?.label || "Hive Admin";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-amber-100 selection:text-amber-900 font-sans">
      <AdminSidebar
        open={navOpen}
        onClose={() => setNavOpen(false)}
        mini={mini}
        onToggleMini={handleToggleMini}
      />

      <div
        className={`transition-all duration-300 ease-in-out flex flex-col min-h-screen ${
          mini ? "lg:ml-[76px]" : "lg:ml-[250px]"
        }`}
      >
        <AdminMobileBar
          title={currentTitle}
          onMenu={() => setNavOpen((o) => !o)}
          onSearch={() => setCmdOpen(true)}
        />

        <div className="hidden lg:block">
          <AdminTopbar onSearch={() => setCmdOpen(true)} />
        </div>

        <main className="flex-1 py-6 sm:pb-8 px-4 sm:px-6 lg:px-8 min-w-0 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      <AdminCommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </div>
  );
}
