import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { ContactPage } from "@/components/c2/pages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = { title: "Contact · Concept 2 · Momentum" };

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
