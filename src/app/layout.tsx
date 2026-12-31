import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Anek_Latin } from "next/font/google";
import { MobileActionBar, WhatsAppButton } from "@/components/shared/Chrome";
import { QuoteProvider } from "@/components/shared/Quote";
import { CleanAddress, SkipLink } from "@/components/shared/SectionLink";
import { brandFiles } from "@/content/cms";
import { pictureOf } from "@/content/media";
import { themeColour, themeCss } from "@/content/theme";
import { asset } from "@/lib/site";
import "./globals.css";

// One variable family (weight + width axes) by the Mumbai foundry Ek Type.
// Expanded and heavy for headlines, regular width for reading. A matching Devanagari cut exists for Marathi later.
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-display", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Krish Outdoor Media · Outdoor and transit advertising in Maharashtra",
    template: "%s · Krish Outdoor Media",
  },
  description: "Outdoor and transit advertising across Maharashtra — MSRTC, Central Railway, Western Railway, N.M.M.T. and Nagpur Metro.",
  icons: { icon: (brandFiles.tabIcon && pictureOf(brandFiles.tabIcon).src) ?? asset("/brand/icon.svg") },
  // Not launched yet: keep it out of search engines. Remove this and the block in public/robots.txt on launch day.
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = { themeColor: themeColour };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <div className={`${anek.variable} theme-c2 min-h-dvh font-sans`} style={{ "--ff-body": "var(--ff-display)" } as CSSProperties}>
          {/* The colours and sizes chosen in the CMS. Being later in the page, they win over globals.css. */}
          {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
          <QuoteProvider>
            <CleanAddress />
            <SkipLink />
            {children}
            <WhatsAppButton />
            <MobileActionBar />
          </QuoteProvider>
        </div>
      </body>
    </html>
  );
}
