import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminAuthProvider } from "@/store/useAdminAuthStore";
import { AdminThemeProvider } from "@/store/useAdminThemeStore";

export const metadata: Metadata = {
  title: "Hive Admin | Management Portal",
  description: "Hive student living and hostel management portal.",
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <AdminThemeProvider>
      <AdminAuthProvider>{children}</AdminAuthProvider>
    </AdminThemeProvider>
  );
}
