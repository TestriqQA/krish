import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/c2/Header";
import { LifePage } from "@/components/c2/LifePage";
import { Footer } from "@/components/c2/sections";
import { teamLife } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

// Static export: every page is built ahead of time and unknown addresses are a 404.
export const dynamicParams = false;
// Without any event there is still one entry, because the export needs at least one; it becomes a 404 page.
export const generateStaticParams = () => (teamLife.items.length > 0 ? teamLife.items.map(({ slug }) => ({ slug })) : [{ slug: "none" }]);

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return teamLife.items.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await find(params);
  return { title: category?.title ?? "Life at Krish", description: category?.text };
}

export default async function Page({ params }: Props) {
  const category = await find(params);
  if (!category) notFound();
  return (
    <>
      <Header />
      <main id="main">
        <LifePage category={category} />
      </main>
      <Footer />
    </>
  );
}
