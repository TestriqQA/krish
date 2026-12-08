import type { Metadata } from "next";
import { Header } from "@/components/c3/Header";
import { ContactPage } from "@/components/c3/pages";
import { Footer } from "@/components/c3/sections";

export const metadata: Metadata = { title: "Contact · Concept 3 · Navigator" };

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
