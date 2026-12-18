import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { CaseStudiesPage } from "@/components/c2/morePages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = { title: "Case studies · Concept 2 · Momentum" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <CaseStudiesPage />
      </main>
      <Footer />
    </>
  );
}
