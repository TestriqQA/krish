import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ConceptBar, MobileActionBar, SkipLink } from "@/components/shared/Chrome";
import { QuoteProvider } from "@/components/shared/Quote";
import { PlannerProvider } from "@/components/c3/Planner";

// Concept 3 — "Navigator": a precise product typeface, with a mono companion for specs and data labels.
const sans = Geist({ subsets: ["latin"], variable: "--ff-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--ff-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Concept 3 · Navigator",
  description: "Plan transit advertising across Maharashtra — MSRTC, Central Railway, Western Railway, N.M.M.T. and Nagpur Metro.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${sans.variable} ${mono.variable} theme-c3 min-h-dvh font-sans`} style={{ "--ff-display": "var(--ff-body)" } as CSSProperties}>
      <QuoteProvider>
        <PlannerProvider>
          <SkipLink />
          <ConceptBar current={3} />
          {children}
          <MobileActionBar />
        </PlannerProvider>
      </QuoteProvider>
    </div>
  );
}
