import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import LayoutWrapper from "@/components/layout/LayoutWrapper";
import { SEO_CONFIG } from "@/config/seo";
import { resolveAbsoluteImageUrl } from "@/lib/seo";
import "./globals.css";

const dmSans = localFont({
  src: [
    {
      path: "../../public/Fonts/DMSans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/Fonts/DMSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/Fonts/DMSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/Fonts/DMSans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/Fonts/DMSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const unbounded = localFont({
  src: [
    {
      path: "../../public/Fonts/Unbounded-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/Fonts/Unbounded-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/Fonts/Unbounded-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/Fonts/Unbounded-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/Fonts/Unbounded-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-unbounded-local",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: {
    default: SEO_CONFIG.defaultTitle,
    template: SEO_CONFIG.titleTemplate,
  },
  description: SEO_CONFIG.defaultDescription,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: SEO_CONFIG.siteName,
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    url: SEO_CONFIG.siteUrl,
    images: [
      {
        url: resolveAbsoluteImageUrl(SEO_CONFIG.defaultImage),
        width: 1200,
        height: 630,
        alt: SEO_CONFIG.defaultTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    images: [resolveAbsoluteImageUrl(SEO_CONFIG.defaultImage)],
  },
  icons: {
    icon: "/Images/favicon.png",
    shortcut: "/Images/favicon.png",
    apple: "/Images/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${unbounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-black">
        <Suspense fallback={null}>
          <LayoutWrapper>{children}</LayoutWrapper>
        </Suspense>
      </body>
    </html>
  );
}
