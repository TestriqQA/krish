import { Header } from "@/components/c2/Header";
import {
  About,
  BoardSection,
  Coverage,
  Cta,
  Faq,
  Filmstrip,
  Footer,
  Hero,
  Journey,
  NetworkStrip,
  NetworksSection,
  Process,
  StatsBand,
  Why,
} from "@/components/c2/sections";
import { CaseStudies, Testimonials } from "@/components/c2/stories";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <NetworkStrip />
        <BoardSection />
        <StatsBand />
        <NetworksSection />
        <Journey />
        <Coverage />
        <Why />
        <Filmstrip />
        <CaseStudies />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
