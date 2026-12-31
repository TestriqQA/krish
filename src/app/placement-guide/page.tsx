import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { PlacementGuidePage } from "@/components/c2/mediaPages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = {
  title: "Placement guide",
  description: "See where your advertisement appears at MSRTC bus stands, on local trains, on N.M.M.T. buses and in Nagpur Metro stations.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <PlacementGuidePage />
      </main>
      <Footer />
    </>
  );
}
