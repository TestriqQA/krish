import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { ConceptBar, MobileActionBar, SkipLink } from "@/components/shared/Chrome";
import { QuoteProvider } from "@/components/shared/Quote";

// Concept 1 — "Prestige": an editorial serif for headlines, paired with its sans companion for everything else.
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--ff-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--ff-body", display: "swap" });

export const metadata: Metadata = {
  title: "Concept 1 · Prestige",
  description: "Outdoor and transit advertising across Maharashtra — MSRTC, Central Railway, Western Railway, N.M.M.T. and Nagpur Metro.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} theme-c1 min-h-dvh font-sans`}>
      <QuoteProvider>
        <SkipLink />
        <ConceptBar current={1} />
        {children}
        <MobileActionBar />
      </QuoteProvider>
    </div>
  );
}
