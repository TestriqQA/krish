import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { MediaCataloguePage } from "@/components/c2/CataloguePage";
import { Footer } from "@/components/c2/sections";
import { catalogueEntries, catalogueText } from "@/content/site";

type Props = { params: Promise<{ network: string }> };

// Static export: one page for each network, and one for both railways. Unknown addresses are a 404.
export const dynamicParams = false;
export const generateStaticParams = () => catalogueEntries.map((network) => ({ network }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, lead } = catalogueText((await params).network);
  return { title, description: lead };
}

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
