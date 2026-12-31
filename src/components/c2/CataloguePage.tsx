"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { catalogueText, company } from "@/content/site";
import { pageHref } from "@/lib/site";
import { Catalogue } from "./Networks";
import { PageHero } from "./pages";
import { Cta } from "./sections";

/**
 * The media catalogue: /media-catalogue/ with every format, and a page for each network, such as /media-catalogue/msrtc/.
 * Every address is a page of its own for visitors and search engines who arrive there. A click on another network only
 * changes the address, the texts and the cards, so the page does not load again or jump to the top.
 */
export function MediaCataloguePage() {
  const [, entry = ""] = (usePathname() ?? "").split("/").filter(Boolean);
  const { name, title, lead } = catalogueText(entry);

  useEffect(() => {
    document.title = `${title} · ${company.brand}`;
  }, [title]);

  return (
    <>
      <PageHero
        parent={entry ? { label: "Media catalogue", href: pageHref("media-catalogue") } : undefined}
        crumb={entry ? name : "Media catalogue"}
        label={entry ? "Media catalogue" : "All our formats"}
        title={
          <>
            {name} <span className="text-gold-400">{entry ? "formats" : "catalogue"}</span>
          </>
        }
        lead={lead}
      />
      <section>
        <div className="wrap pb-20 lg:pb-28">
          <Catalogue entry={entry} onPick={(network) => window.history.pushState(null, "", pageHref("media-catalogue", network))} />
        </div>
      </section>
      <Cta />
    </>
  );
}
