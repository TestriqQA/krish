import { Catalogue, Compare } from "@/components/c3/Catalogue";
import { Header } from "@/components/c3/Header";
import { HeroPlanner } from "@/components/c3/HeroPlanner";
import { Placement } from "@/components/c3/Placement";
import { PlanBar, QuoteSection } from "@/components/c3/PlanFlow";
import { Faq, Field, Footer, HowWhy, Kpis } from "@/components/c3/sections";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroPlanner />
        <Kpis />
        <Catalogue />
        <Placement />
        <Compare />
        <Field />
        <HowWhy />
        <Faq />
        <QuoteSection />
      </main>
      <Footer />
      <PlanBar />
    </>
  );
}
