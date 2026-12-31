import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { MediaCataloguePage } from "@/components/c2/CataloguePage";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = {
  title: "Media catalogue",
  description: "Every advertising format on Maharashtra's buses, trains and metro, with sizes, quantities and minimum booking.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <MediaCataloguePage />
      </main>
      <Footer />
    </>
  );
}
