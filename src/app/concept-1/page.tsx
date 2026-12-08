import { Header } from "@/components/c1/Header";
import { About, Coverage, Cta, Faq, Footer, Formats, Gallery, Hero, NetworkSection, NetworkStrip, Process, Statement, Why } from "@/components/c1/sections";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <NetworkStrip />
        <Statement />
        <NetworkSection />
        <Formats />
        <Why />
        <Coverage />
        <Gallery />
        <Process />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
