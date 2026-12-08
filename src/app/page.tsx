import { Geist } from "next/font/google";
import { Logo } from "@/components/shared/Img";
import { asset, concepts } from "@/lib/site";

const sans = Geist({ subsets: ["latin"], display: "swap" });

/** Entry page for the client demo: the logo and one button per concept, nothing else. */
export default function Page() {
  return (
    <div className={`${sans.className} min-h-dvh bg-paper`}>
      <header className="wrap flex flex-col items-start gap-8 pt-8 lg:flex-row lg:items-center lg:justify-between">
        <Logo className="h-14 w-auto" />
        <nav aria-label="Design concepts" className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          {concepts.map((c) => (
            <a
              key={c.id}
              href={asset(`/${c.slug}/`)}
              className="inline-flex min-w-44 items-center justify-center rounded-xl bg-brand-600 px-7 py-3.5 text-[1rem] font-semibold text-white shadow-[0_10px_30px_-14px_rgb(105_51_145/0.7)] transition-colors hover:bg-brand-700"
            >
              Concept {c.id}
            </a>
          ))}
        </nav>
      </header>
    </div>
  );
}
