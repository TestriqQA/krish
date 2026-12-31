import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/c2/Header";
import { CaseStudyPage } from "@/components/c2/morePages";
import { Footer } from "@/components/c2/sections";
import { cases } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

// Static export: every case study is built ahead of time and unknown addresses are a 404.
export const dynamicParams = false;
// Without any case study there is still one entry, because the export needs at least one; it becomes a 404 page.
export const generateStaticParams = () => (cases.length > 0 ? cases.map(({ slug }) => ({ slug })) : [{ slug: "none" }]);

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return cases.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await find(params);
  return { title: study?.title ?? "Case study", description: study?.summary };
}

export default async function Page({ params }: Props) {
  const study = await find(params);
  if (!study) notFound();
  return (
    <>
      <Header />
      <main id="main">
        <CaseStudyPage study={study} />
      </main>
      <Footer />
    </>
  );
}
