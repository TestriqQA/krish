import { company } from "@/content/site";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Img";

/**
 * The way from this website to Krish Intratrade's corporate one. The pages leave it out until
 * `company.corporateSite` holds an address.
 */
export function CorporateSite() {
  return (
    <div className="flex flex-col gap-7 rounded-3xl border border-white/12 bg-card p-7 sm:p-9 lg:flex-row lg:items-center lg:gap-10">
      <span className="self-start rounded-2xl bg-white px-5 py-3.5 lg:self-center">
        <Logo className="h-14 w-auto" />
      </span>
      <div className="lg:flex-1">
        <h3 className="text-title font-semibold leading-tight text-white">More about {company.legalName}</h3>
        <p className="mt-2 max-w-[56ch] text-copy leading-relaxed text-white/70">
          See our other business verticals, company background and capabilities on the corporate website.
        </p>
      </div>
      <a
        href={company.corporateSite}
        target="_blank"
        rel="noopener noreferrer"
        className="label inline-flex shrink-0 items-center gap-3 self-start whitespace-nowrap rounded-full bg-gold-400 px-7 py-[1.15rem] text-brand-950 transition-colors hover:bg-gold-300 max-sm:px-5 max-sm:tracking-[0.08em]! lg:self-center"
      >
        Visit corporate website <Icon name="arrow-up-right" size={17} stroke={2.2} />
      </a>
    </div>
  );
}
