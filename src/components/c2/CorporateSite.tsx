import { company } from "@/content/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";
import { PlaceholderTag } from "./PlaceholderTag";

/**
 * The way from this website to Krish Intratrade's corporate one. Until `company.corporateSite` holds an
 * address, the button is drawn but is not a link, so nobody is sent to a page that does not exist.
 */
export function CorporateSite() {
  const button = "label inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-7 py-[1.15rem] max-sm:px-5 max-sm:tracking-[0.08em]!";
  return (
    <div className="flex flex-col gap-7 rounded-3xl border border-white/12 bg-[#1c1030] p-7 sm:p-9 lg:flex-row lg:items-center lg:gap-10">
      <span className="self-start rounded-2xl bg-white px-5 py-3.5 lg:self-center">
        <Logo className="h-14 w-auto" />
      </span>
      <div className="lg:flex-1">
        <h3 className="text-[1.4rem] font-bold leading-tight text-white">More about {company.legalName}</h3>
        <p className="mt-2 max-w-[56ch] text-[1.02rem] leading-relaxed text-white/70">
          See our other business verticals, company background and capabilities on the corporate website.
        </p>
      </div>
      {company.corporateSite ? (
        <a
          href={company.corporateSite}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} self-start bg-gold-400 text-brand-950 transition-colors hover:bg-gold-300 lg:self-center`}
        >
          Visit corporate website <Icon name="arrow-up-right" size={17} stroke={2.2} />
        </a>
      ) : (
        <div className="flex flex-col items-start gap-3 lg:items-center">
          <span className={`${button} border border-dashed border-white/35 text-white/75`}>
            Visit corporate website <Icon name="arrow-up-right" size={17} stroke={2.2} />
          </span>
          <PlaceholderTag>Link to come</PlaceholderTag>
        </div>
      )}
    </div>
  );
}
