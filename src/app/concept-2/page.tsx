import { Header } from "@/components/c2/Header";
import { About, BoardSection, Coverage, Cta, Faq, Filmstrip, Footer, Journey, NetworkStrip, Process, StatsBand, Why } from "@/components/c2/sections";
import { HeroSlider } from "@/components/c2/HeroSlider";
import { Networks } from "@/components/c2/Networks";
import { PlacementGuide } from "@/components/c2/PlacementGuide";
import { CaseStudies, Testimonials } from "@/components/c2/stories";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSlider />
        <NetworkStrip />
        <Networks />
        <PlacementGuide />
        <BoardSection />
        <StatsBand />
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
