import { Panels } from "./Networks";
import { PageHero } from "./pages";
import { PlacementGuide } from "./PlacementGuide";
import { Coverage, Cta, Faq, StatsBand } from "./sections";

/* The pages under "Media" in the menu, and the questions. Each one shows a section of the homepage under a heading of its own.
   The media catalogue is in CataloguePage.tsx. */

export function MediaNetworkPage() {
  return (
    <>
      <PageHero
        crumb="Media network"
        label="Our media network"
        title={
          <>
            Multiple networks. <span className="text-gold-400">One partner.</span>
          </>
        }
        lead="State buses, Mumbai's local trains, city buses and Nagpur's metro, all booked through one team. Choose a network to see what it offers."
      />
      <section className="overflow-x-clip">
        <div className="wrap pb-20 lg:pb-28">
          <Panels />
        </div>
      </section>
      <StatsBand />
      <Cta />
    </>
  );
}

export function PlacementGuidePage() {
  return (
    <>
      <PageHero
        crumb="Placement guide"
        label="See where your ad appears"
        title={
          <>
            Placement <span className="text-gold-400">guide</span>
          </>
        }
        lead="Choose your media, then tap a number to light up that placement."
      />
      <PlacementGuide own />
      <Cta />
    </>
  );
}

export function CoverageMapPage() {
  return (
    <>
      <PageHero
        crumb="Coverage map"
        label="From major cities to regional markets"
        title={
          <>
            Coverage <span className="text-gold-400">map</span>
          </>
        }
        lead="Where each of our networks runs across Maharashtra."
      />
      <Coverage own />
      <Cta />
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <PageHero
        crumb="FAQ"
        label="Before you book"
        title={
          <>
            Asked <span className="text-gold-400">often</span>
          </>
        }
        lead="Answers to what advertisers ask us before they book."
      />
      <Faq own />
      <Cta />
    </>
  );
}
