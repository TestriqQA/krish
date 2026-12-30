import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { CareersPage } from "@/components/c2/CareersPage";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = { title: "Careers" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <CareersPage />
      </main>
      <Footer />
    </>
  );
}
