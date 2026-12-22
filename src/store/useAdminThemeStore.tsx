"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type PaletteId =
  | "hive"
  | "ember"
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "rose";

export interface ColorPalette {
  id: PaletteId;
  name: string;
  description: string;
  primaryHex: string;
  secondaryHex: string;
  glowHex: string;
  gradientClass: string;
  hoverGradientClass: string;
  textClass: string;
  borderClass: string;
  bgLightClass: string;
  ringClass: string;
}

export const ADMIN_PALETTES: Record<PaletteId, ColorPalette> = {
  hive: {
    id: "hive",
    name: "Hive Gold",
    description: "Signature Hive warm yellow & amber",
    primaryHex: "#e5a000",
    secondaryHex: "#ffc233",
    glowHex: "rgba(255, 194, 51, 0.35)",
    gradientClass: "from-amber-500 to-yellow-400",
    hoverGradientClass: "hover:from-amber-600 hover:to-yellow-500",
    textClass: "text-amber-600",
    borderClass: "border-amber-500",
    bgLightClass: "bg-amber-50",
    ringClass: "focus:ring-amber-500/20",
  },
  ember: {
    id: "ember",
    name: "Ember Orange",
    description: "Warm high-contrast energy",
    primaryHex: "#f97316",
    secondaryHex: "#f59e0b",
    glowHex: "rgba(249, 115, 22, 0.35)",
    gradientClass: "from-orange-500 to-amber-500",
    hoverGradientClass: "hover:from-orange-600 hover:to-amber-600",
    textClass: "text-orange-500",
    borderClass: "border-orange-500",
    bgLightClass: "bg-orange-50",
    ringClass: "focus:ring-orange-500/20",
  },
  emerald: {
    id: "emerald",
    name: "Emerald Jade",
    description: "Fresh botanical clarity",
    primaryHex: "#10b981",
    secondaryHex: "#14b8a6",
    glowHex: "rgba(16, 185, 129, 0.35)",
    gradientClass: "from-emerald-500 to-teal-500",
    hoverGradientClass: "hover:from-emerald-600 hover:to-teal-600",
    textClass: "text-emerald-600",
    borderClass: "border-emerald-500",
    bgLightClass: "bg-emerald-50",
    ringClass: "focus:ring-emerald-500/20",
  },
  sapphire: {
    id: "sapphire",
    name: "Sapphire Blue",
    description: "Deep executive focus",
    primaryHex: "#2563eb",
    secondaryHex: "#06b6d4",
    glowHex: "rgba(37, 99, 235, 0.35)",
    gradientClass: "from-blue-600 to-cyan-500",
    hoverGradientClass: "hover:from-blue-700 hover:to-cyan-600",
    textClass: "text-blue-600",
    borderClass: "border-blue-600",
    bgLightClass: "bg-blue-50",
    ringClass: "focus:ring-blue-500/20",
  },
  amethyst: {
    id: "amethyst",
    name: "Royal Amethyst",
    description: "Modern violet accent",
    primaryHex: "#8b5cf6",
    secondaryHex: "#d946ef",
    glowHex: "rgba(139, 92, 246, 0.35)",
    gradientClass: "from-violet-600 to-fuchsia-500",
    hoverGradientClass: "hover:from-violet-700 hover:to-fuchsia-600",
    textClass: "text-violet-600",
    borderClass: "border-violet-600",
    bgLightClass: "bg-violet-50",
    ringClass: "focus:ring-violet-500/20",
  },
  rose: {
    id: "rose",
    name: "Crimson Rose",
    description: "Bold editorial accent",
    primaryHex: "#f43f5e",
    secondaryHex: "#fb7185",
    glowHex: "rgba(244, 63, 94, 0.35)",
    gradientClass: "from-rose-500 to-pink-500",
    hoverGradientClass: "hover:from-rose-600 hover:to-pink-600",
    textClass: "text-rose-600",
    borderClass: "border-rose-500",
    bgLightClass: "bg-rose-50",
    ringClass: "focus:ring-rose-500/20",
  },
};

const PALETTE_COOKIE_KEY = "hive_admin_palette";

function getPaletteCookie(): PaletteId | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${PALETTE_COOKIE_KEY}=([^;]*)`)
  );
  const val = match ? (decodeURIComponent(match[1]) as PaletteId) : null;
  return val && ADMIN_PALETTES[val] ? val : null;
}

function setPaletteCookie(paletteId: PaletteId, days = 365): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${PALETTE_COOKIE_KEY}=${encodeURIComponent(
    paletteId
  )}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function applyThemeVariables(palette: ColorPalette): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--admin-primary", palette.primaryHex);
  root.style.setProperty("--admin-secondary", palette.secondaryHex);
  root.style.setProperty("--admin-glow", palette.glowHex);
}

interface AdminThemeContextValue {
  paletteId: PaletteId;
  palette: ColorPalette;
  palettes: ColorPalette[];
  setPaletteId: (id: PaletteId) => void;
}

const AdminThemeContext = createContext<AdminThemeContextValue | null>(null);

const PALETTE_CHANGE_EVENT = "hive-admin-palette-change";

function subscribePalette(callback: () => void) {
  window.addEventListener(PALETTE_CHANGE_EVENT, callback);
  return () => window.removeEventListener(PALETTE_CHANGE_EVENT, callback);
}

function getPaletteSnapshot(): PaletteId {
  return getPaletteCookie() ?? "hive";
}

export function AdminThemeProvider({ children }: { children: ReactNode }) {
  const paletteId = useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    () => "hive" as PaletteId
  );

  useEffect(() => {
    applyThemeVariables(ADMIN_PALETTES[paletteId] ?? ADMIN_PALETTES.hive);
  }, [paletteId]);

  const setPaletteId = useCallback((id: PaletteId) => {
    const next = ADMIN_PALETTES[id];
    if (!next) return;
    setPaletteCookie(id);
    applyThemeVariables(next);
    window.dispatchEvent(new Event(PALETTE_CHANGE_EVENT));
  }, []);

  const value = useMemo<AdminThemeContextValue>(
    () => ({
      paletteId,
      palette: ADMIN_PALETTES[paletteId] ?? ADMIN_PALETTES.hive,
      palettes: Object.values(ADMIN_PALETTES),
      setPaletteId,
    }),
    [paletteId, setPaletteId]
  );

  return (
    <AdminThemeContext.Provider value={value}>
      {children}
    </AdminThemeContext.Provider>
  );
}

export function useAdminThemeStore(): AdminThemeContextValue {
  const ctx = useContext(AdminThemeContext);
  if (!ctx) {
    return {
      paletteId: "hive",
      palette: ADMIN_PALETTES.hive,
      palettes: Object.values(ADMIN_PALETTES),
      setPaletteId: () => {},
    };
  }
  return ctx;
}
