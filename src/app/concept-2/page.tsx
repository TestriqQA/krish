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
        <Process />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
