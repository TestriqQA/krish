import type { Metadata } from "next";
import { Header } from "@/components/c1/Header";
import { ContactPage } from "@/components/c1/pages";
import { Footer } from "@/components/c1/sections";

export const metadata: Metadata = { title: "Contact · Concept 1 · Prestige" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}
