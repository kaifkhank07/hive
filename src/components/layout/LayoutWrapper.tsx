"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Script from "next/script";
import CtaActions from "./CtaActions";

/**
 * Shared admin route check.
 */
function useIsAdminRoute() {
  const pathname = usePathname();
  return pathname?.startsWith("/admin") ?? false;
}

function LayoutCtaActions() {
  const isAdmin = useIsAdminRoute();

  if (isAdmin) return null;

  return <CtaActions />;
}

// function LayoutChatbot() {
//   const isAdmin = useIsAdminRoute();

//   useEffect(() => {
//     if (typeof document === "undefined") return;
//     const host = document.getElementById("aurus-chat");
//     const api = (
//       window as typeof window & { AurusChat?: { close?: () => void } }
//     ).AurusChat;

//     if (isAdmin) {
//       api?.close?.();
//       if (host) {
//         host.style.display = "none";
//       }
//     } else if (host) {
//       host.style.display = "";
//     }
//   }, [isAdmin]);

//   if (isAdmin) return null;

//   return (
//     <Script
//       id="aurus-chat-widget"
//       src="/aurus-chat.js"
//       strategy="afterInteractive"
//       data-leads="/api/chatbot-leads"
//       data-residences="/api/residences?limit=100"
//       data-ai="off"
//       data-right="20"
//       data-bottom="90"
//     />
//   );
// }

export default function LayoutWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <SmoothScroll>
      <LayoutCtaActions />
      {/* <LayoutChatbot /> */}
      <Navbar />
      {children}
      <Footer />
    </SmoothScroll>
  );
}
