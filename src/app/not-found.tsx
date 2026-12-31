import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { goldLink, PageHero } from "@/components/c2/pages";
import { Footer, primaryBtn } from "@/components/c2/sections";
import { Icon } from "@/components/shared/Icon";
import { pageHref } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

/** Becomes 404.html; public/.htaccess tells the web server to show it. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          crumb="Page not found"
          label="Error 404"
          title={
            <>
              This page is <span className="text-gold-400">not here.</span>
            </>
          }
          lead="The address may have changed, or it has a typing mistake. You can go on from here."
          actions={
            <>
              <a href={pageHref()} className={primaryBtn}>
                Go to the homepage <Icon name="arrow-right" size={16} stroke={2.2} />
              </a>
              <a href={pageHref("media-catalogue")} className={goldLink}>
                See media formats <Icon name="arrow-right" size={16} stroke={2.2} />
              </a>
              <a href={pageHref("contact")} className={goldLink}>
                Contact us <Icon name="arrow-right" size={16} stroke={2.2} />
              </a>
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
