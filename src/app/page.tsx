import { Header } from "@/components/c2/Header";
import { About, BoardSection, Coverage, Cta, Faq, Footer, Journey, Process, StatsBand, Why } from "@/components/c2/sections";
import { HeroSlider } from "@/components/c2/HeroSlider";
import { Networks } from "@/components/c2/Networks";
import { PlacementGuide } from "@/components/c2/PlacementGuide";
import { CaseStudies, Testimonials } from "@/components/c2/stories";

/** The order of the sections is the client's (29 December 2026). The media catalogue is part of Networks. */
export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSlider />
        <StatsBand />
        <Networks />
        <PlacementGuide />
        <BoardSection />
        <Coverage />
        <Journey />
        <Process />
        <Why />
        <About />
        <CaseStudies />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
