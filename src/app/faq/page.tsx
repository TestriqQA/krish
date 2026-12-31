import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { FaqPage } from "@/components/c2/mediaPages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about booking outdoor and transit advertising with Krish Outdoor Media.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <FaqPage />
      </main>
      <Footer />
    </>
  );
}
