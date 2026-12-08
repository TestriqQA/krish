import type { Metadata } from "next";
import { Header } from "@/components/c3/Header";
import { TeamPage } from "@/components/c3/pages";
import { Footer } from "@/components/c3/sections";
import { PlanBar } from "@/components/c3/PlanFlow";
export const metadata: Metadata = { title: "Team · Concept 3 · Navigator" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <TeamPage />
      </main>
      <Footer />
      <PlanBar />
    </>
  );
}
