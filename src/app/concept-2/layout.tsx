import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Anek_Latin } from "next/font/google";
import { ConceptBar, MobileActionBar, SkipLink } from "@/components/shared/Chrome";
import { QuoteProvider } from "@/components/shared/Quote";

// Concept 2 — "Momentum": one variable family (weight + width axes) by the Mumbai foundry Ek Type.
// Expanded and heavy for headlines, regular width for reading. A matching Devanagari cut exists for Marathi later.
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-display", display: "swap" });

export const metadata: Metadata = {
  title: "Concept 2 · Momentum",
  description: "Outdoor and transit advertising across Maharashtra — MSRTC, Central Railway, Western Railway, N.M.M.T. and Nagpur Metro.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${anek.variable} theme-c2 min-h-dvh font-sans`} style={{ "--ff-body": "var(--ff-display)" } as CSSProperties}>
      <QuoteProvider>
        <SkipLink />
        <ConceptBar current={2} />
        {children}
        <MobileActionBar />
      </QuoteProvider>
    </div>
  );
}
