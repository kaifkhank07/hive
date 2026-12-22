"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";
import Icon from "../ui/AdminIcons";
import AdminPaletteSelector from "./AdminPaletteSelector";

export interface AdminTopbarProps {
  onSearch: () => void;
}

export default function AdminTopbar({ onSearch }: AdminTopbarProps) {
  const router = useRouter();
  const { admin, logout } = useAdminAuthStore();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
      <button
        type="button"
        onClick={onSearch}
        className="flex-1 max-w-md flex items-center gap-3 px-4 py-2 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer transition-all shadow-2xs group text-left"
      >
        <span className="text-slate-400 group-hover:text-amber-500 transition-colors">
          <Icon name="search" size={15} />
        </span>
        <span className="text-xs text-slate-500 font-medium select-none truncate">
          Search hostels, institutes, enquiries…
        </span>
        <span className="ml-auto text-[10px] font-bold text-slate-400 bg-white border border-slate-200/80 rounded px-1.5 py-0.5 shadow-2xs">
          ⌘K
        </span>
      </button>

      <div className="flex items-center gap-2 sm:gap-3">
        <AdminPaletteSelector />

        <div className="relative" ref={userMenuRef}>
          <button
            type="button"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200/80 cursor-pointer transition-all"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
              {admin?.name?.charAt(0).toUpperCase() || "H"}
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-slate-800 max-w-[110px] truncate">
              {admin?.name || "Admin"}
            </span>
            <Icon name="chev" size={10} className="text-slate-400" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2 z-50">
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {admin?.name || "Hive Admin"}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {admin?.email || "admin@hive.com"}
                </div>
              </div>

              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-all text-left cursor-pointer"
                >
                  <Icon name="logout" size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
