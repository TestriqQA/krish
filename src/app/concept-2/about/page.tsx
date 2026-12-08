import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { AboutPage } from "@/components/c2/pages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = { title: "About · Concept 2 · Momentum" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
