import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { CoverageMapPage } from "@/components/c2/mediaPages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = {
  title: "Coverage map",
  description: "A map of Maharashtra with the outdoor and transit advertising networks available in each city.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <CoverageMapPage />
      </main>
      <Footer />
    </>
  );
}
