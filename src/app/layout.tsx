import type { Metadata, Viewport } from "next";
import { brandFiles } from "@/content/cms";
import { pictureOf } from "@/content/media";
import { asset } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Krish Outdoor Media — website design concepts",
    template: "%s · Krish Outdoor Media",
  },
  description: "Three homepage design concepts for Krish Outdoor Media, the outdoor and transit advertising division of Krish Intratrade Pvt. Ltd.",
  icons: { icon: (brandFiles.tabIcon && pictureOf(brandFiles.tabIcon).src) ?? asset("/brand/icon.svg") },
  // Design review build: keep it out of search engines.
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#693391",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
