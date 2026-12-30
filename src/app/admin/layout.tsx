import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminAuthProvider } from "@/store/useAdminAuthStore";
import { AdminThemeProvider } from "@/store/useAdminThemeStore";

export const metadata: Metadata = {
  title: { absolute: "Hive Admin | Management Portal" },
  description: "Hive student living and hostel management portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <AdminThemeProvider>
      <AdminAuthProvider>{children}</AdminAuthProvider>
    </AdminThemeProvider>
  );
}
