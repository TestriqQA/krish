/**
 * What the client's team has published in the CMS, in the shapes that site.ts uses.
 *
 * `cms.json` is written by scripts/pull-content.mjs before every build. Everything here is optional: a list or
 * page that is still empty in the CMS is `undefined`, and site.ts then keeps its own text.
 */
import type { IconChoice, IconName } from "@/components/shared/Icon";
import type { ImageName } from "./media";
import type { CaseStudy, City, EmployeeStory, HeroSlide, Job, LifeEvent, LifeMedia, MediaFormat, Network, NetworkId, Person, Testimonial } from "./site";
import snapshot from "./cms.json";

type Pic = { image: ImageName; alt: string; focus?: string };
/** An icon from the list, or the text of an uploaded SVG file. */
type IconFields = { icon?: IconName; iconFile?: string };
type Card = { title: string; text?: string } & IconFields;
type Fact = { value: string; label: string };

type Snapshot = {
  companyDetails?: {
    legalName: string;
    brand: string;
    tagline?: string;
    logo?: Pic;
    logoMark?: Pic;
    tabIcon?: Pic;
    phone: string;
    whatsapp: string;
    email: string;
    careersEmail?: string;
    corporateSite?: string;
    busStands?: string;
    districts?: string;
    offices?: { label: string; city: string; address?: string[] }[];
    social?: { name: string; url: string }[];
    disclaimer?: string;
  };
  homePage?: {
    stats?: (Fact & { detail?: string })[];
    strengths?: Card[];
    process?: Card[];
    sectors?: string[];
    aboutLead?: string;
    aboutBody?: string;
    placementIcons?: Record<string, IconFields>;
  };
  aboutPage?: {
    lead: string;
    image?: Pic;
    story?: string[];
    facts?: Fact[];
    milestones?: (Card & { when: string })[];
    values?: Card[];
    divisions?: { title: string; items?: string[]; current?: boolean }[];
    publicWork?: Fact[];
  };
  teamPage?: { lead: string; facts?: Fact[]; functions?: Card[]; lifeLead?: string; workflowIcons?: Record<string, IconFields> };
  careersPage?: {
    lead: string;
    wall?: ({ type: "photo"; image: ImageName } | { value: string; label: string })[];
    levels?: string[];
    benefits?: Card[];
    hiring?: Card[];
    confirmed?: boolean;
  };
  contactPage?: { lead: string; next?: Card[] };
  /** The look of the website, see theme.ts. */
  websiteDesign?: {
    main?: string;
    accent?: string;
    background?: string;
    headingWeight?: string;
    headingLetters?: string;
    headingSize?: string;
    textSize?: string;
    corners?: string;
    css?: string;
  };
  heroSlide?: {
    id: string;
    tab: string;
    label?: string;
    titlePlain: string;
    titleGold: string;
    text: string;
    image: Pic;
    imagePhone?: Pic;
    video?: string;
    buttonLabel: string;
    buttonTarget: string;
  }[];
  testimonial?: { quote: string; name: string; role?: string; company: string; photo?: Pic }[];
  network?: ({
    slug: string;
    name: string;
    fullName?: string;
    mode: Network["mode"];
    region?: string;
    headline?: string;
    blurb: string;
    scaleValue: string;
    scaleUnit: string;
    facts?: Fact[];
    coverage?: string;
    image: Pic;
    gallery?: Pic[];
  } & IconFields)[];
  mediaFormat?: {
    slug: string;
    network: string;
    name: string;
    short: string;
    status: MediaFormat["status"];
    kind: MediaFormat["kind"];
    placement?: MediaFormat["placement"];
    regions?: MediaFormat["regions"];
    summary: string;
    scale?: string;
    specs?: Fact[];
    image: Pic;
  }[];
  groundPhoto?: { image: Pic; city?: string; place?: string; format?: string; network?: string; featured?: boolean }[];
  town?: { id: string; name: string; location: { lat: number; lng: number }; networks: string[]; major?: boolean; label?: City["label"] }[];
  caseStudy?: {
    slug: string;
    title: string;
    ready?: boolean;
    network: string;
    kind: string;
    summary: string;
    image: Pic;
    facts?: Fact[];
    intro: string;
    brief?: Fact[];
    task?: string[];
    idea?: string[];
    work?: string[];
    result?: string[];
    media?: { title: string; detail?: string; text?: string; image: Pic }[];
    stepsTitle?: string;
    steps?: (Card & { when: string })[];
    tips?: Card[];
  }[];
  person?: { name: string; role: string; level: "leadership" | "team"; photo?: Pic; bio: string; experience?: string; linkedin?: string; points?: string[] }[];
  lifeCategory?: ({ slug: string; title: string; text: string; cover?: Pic } & IconFields)[];
  lifeEvent?: {
    title: string;
    category: string;
    date?: string;
    text: string;
    media?: ((Pic & { type: "photo" }) | { type: "video"; title: string; youtube?: string; file?: string; poster?: Pic })[];
  }[];
  jobOpening?: { id: string; title: string; open?: boolean; team: string; place: Job["place"]; experience?: string; type?: string; lookingFor?: string[] }[];
  employeeStory?: { quote: string; name: string; role: string; photo?: Pic }[];
  question?: { question: string; answer: string; topic: "advertising" | "careers"; onContact?: boolean }[];
  images?: Record<string, { w: number; h: number; focus?: string; src: string; srcSet: string }>;
};

const data = snapshot as unknown as Snapshot;

/** The pictures stored in the CMS, by name. */
export const cmsImages = data.images ?? {};
export const design = data.websiteDesign;

/** `undefined` for a list with nothing in it, so that `??` in site.ts falls back to the text in the code. */
function filled<T, R>(list: readonly T[] | undefined, map: (item: T) => R): R[] | undefined {
  return list?.length ? list.map(map) : undefined;
}
const pair = (f: Fact) => [f.value, f.label] as const;
const labelled = (f: Fact) => [f.label, f.value] as const;
const card = (c: Card) => ({ title: c.title, text: c.text ?? "" });
/** An uploaded icon goes before one from the list. */
const iconOf = (x: IconFields | undefined): IconChoice | undefined => (x?.iconFile ? { svg: x.iconFile } : x?.icon);
const iconCard = (c: Card) => ({ ...card(c), icon: iconOf(c) ?? "check" });
const iconsOf = (all: Record<string, IconFields> | undefined): Record<string, IconChoice | undefined> =>
  Object.fromEntries(Object.entries(all ?? {}).map(([place, x]) => [place, iconOf(x)]));

/** Drops the fields that have no value, so that spreading does not remove the text in the code. */
function only<T extends object>(value: T) {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as { [K in keyof T]?: Exclude<T[K], undefined> };
}

const c = data.companyDetails;
export const company =
  c &&
  only({
    legalName: c.legalName,
    brand: c.brand,
    tagline: c.tagline,
    phoneDisplay: c.phone,
    phoneHref: c.phone && `tel:${c.phone.replace(/[^\d+]/g, "")}`,
    whatsapp: c.whatsapp?.replace(/\D/g, ""),
    email: c.email,
    careersEmail: c.careersEmail,
    corporateSite: c.corporateSite,
    offices: filled(c.offices, (o) => ({ label: o.label, city: o.city, lines: o.address ?? [] })),
    socialLinks: c.social,
    disclaimer: c.disclaimer,
  });
/** Without these, the files in /public/brand are used. */
export const brandFiles = { logo: c?.logo?.image, mark: c?.logoMark?.image, tabIcon: c?.tabIcon?.image };
export const reach = c?.busStands && c.districts ? { stands: c.busStands, districts: c.districts } : undefined;

const home = data.homePage;
export const stats = filled(home?.stats, (s) => ({ value: s.value, label: s.label, detail: s.detail ?? "" }));
export const strengths = filled(home?.strengths, (s) => ({ ...card(s), icon: iconOf(s) }));
export const placementIcons = iconsOf(home?.placementIcons);
export const process = filled(home?.process, card);
export const sectors = filled(home?.sectors, (s) => s);

const a = data.aboutPage;
export const about = only({ lead: home?.aboutLead, body: home?.aboutBody, facts: filled(a?.facts, pair) });
export const aboutPage = only({
  lead: a?.lead,
  image: a?.image?.image,
  imageAlt: a?.image?.alt,
  story: filled(a?.story, (s) => s),
  milestones: filled(a?.milestones, (m) => ({ when: m.when, ...card(m) })),
  values: filled(a?.values, card),
});
export const divisions = filled(a?.divisions, (d) => ({ title: d.title, items: d.items ?? [], current: d.current ?? false }));
export const publicWork = filled(a?.publicWork, (w) => w);

const t = data.teamPage;
export const teamPage = only({ lead: t?.lead, facts: filled(t?.facts, pair), functions: filled(t?.functions, iconCard) });
export const workflowIcons = iconsOf(t?.workflowIcons);
export const lifeLead = t?.lifeLead;

const w = data.careersPage;
export const careersPage = only({
  lead: w?.lead,
  // one list in the CMS, two columns on the page
  wall: w?.wall && w.wall.length > 1 ? [0, 1].map((side) => w.wall!.filter((_, i) => i % 2 === side)) : undefined,
  levels: filled(w?.levels, (l) => l),
  benefits: filled(w?.benefits, (b) => ({ title: b.title, text: b.text, icon: iconOf(b) ?? "check" })),
  hiring: filled(w?.hiring, iconCard),
  confirmed: w?.confirmed,
});

export const contactPage = only({ lead: data.contactPage?.lead, next: filled(data.contactPage?.next, card) });

export const heroSlides = filled(data.heroSlide, (s): HeroSlide => ({
  id: s.id,
  tab: s.tab,
  label: s.label ?? "",
  title: [s.titlePlain, s.titleGold],
  text: s.text,
  image: s.image.image,
  imageAlt: s.image.alt,
  imagePhone: s.imagePhone?.image,
  video: s.video,
  focus: s.image.focus ?? "50% 50%",
  button: { label: s.buttonLabel, target: s.buttonTarget },
}));

/* A network's page address is its ID everywhere on the website. The CMS form shows only what the pages
   use today; the other fields can be missing on new entries, so they have a stand-in here. */
export const networks = filled(data.network, (n): Network => ({
  id: n.slug as NetworkId,
  name: n.name,
  fullName: n.fullName ?? n.name,
  mode: n.mode,
  icon: iconOf(n),
  region: n.region ?? "",
  headline: n.headline ?? n.name,
  blurb: n.blurb,
  scale: [n.scaleValue, n.scaleUnit],
  facts: (n.facts ?? []).map(labelled),
  image: n.image.image,
  imageAlt: n.image.alt,
  gallery: (n.gallery ?? []).map((g) => [g.image, g.alt] as const),
}));
export const coverage = filled(
  data.network?.filter((n) => n.coverage),
  (n) => ({ network: n.slug as NetworkId, where: n.coverage! }),
);

export const formats = filled(data.mediaFormat, (f): MediaFormat => ({
  id: f.slug,
  network: f.network as NetworkId,
  name: f.name,
  short: f.short,
  kind: f.kind,
  placement: f.placement ?? "Station",
  regions: f.regions ?? [],
  summary: f.summary,
  scale: f.status === "coming-soon" ? "Coming soon" : (f.scale ?? ""),
  specs: (f.specs ?? []).map(labelled),
  image: f.image.image,
  imageAlt: f.image.alt,
  status: f.status,
}));

const networkName = (id: string) => data.network?.find((n) => n.slug === id)?.name ?? "";
const isStrip = (p: { featured?: boolean; network?: string }) => !p.featured && (p.network ?? "msrtc") === "msrtc";
export const gallery = filled(
  data.groundPhoto?.filter((p) => !isStrip(p)),
  (p) => ({
    image: p.image.image,
    alt: p.image.alt,
    format: p.format ?? p.place ?? "",
    network: [networkName(p.network ?? "msrtc"), p.city].filter(Boolean).join(" · "),
  }),
);
export const installations = filled(data.groundPhoto?.filter(isStrip), (p) => ({
  image: p.image.image,
  alt: p.image.alt,
  city: p.city ?? "",
  stand: p.place ?? "",
}));

export const cities = filled(data.town, (x): City => ({
  id: x.id.replace(/^town-/, ""),
  name: x.name,
  lat: x.location.lat,
  lon: x.location.lng,
  networks: x.networks as NetworkId[],
  major: x.major,
  label: x.label,
}));

const readyCases = data.caseStudy?.filter((s) => s.ready);
export const cases = filled(readyCases, (s): CaseStudy => ({
  slug: s.slug,
  title: s.title,
  network: s.network as NetworkId,
  kind: s.kind,
  summary: s.summary,
  image: s.image.image,
  imageAlt: s.image.alt,
  focus: s.image.focus,
  facts: (s.facts ?? []).map(pair),
  intro: s.intro,
  brief: (s.brief ?? []).map(labelled),
  story: (
    [
      ["The task", s.task],
      ["The idea", s.idea],
      ["The work", s.work],
      ["The result", s.result],
    ] as const
  ).flatMap(([title, text]) => (text?.length ? [{ title, text }] : [])),
  media: (s.media ?? []).map((m) => ({ title: m.title, detail: m.detail ?? "", text: m.text ?? "", image: m.image.image, imageAlt: m.image.alt })),
  steps: { title: s.stepsTitle ?? "How it ran", items: (s.steps ?? []).map((x) => ({ when: x.when, ...card(x) })) },
  tips: (s.tips ?? []).map(card),
}));

export const testimonials = filled(data.testimonial, (x): Testimonial => ({
  quote: x.quote,
  name: x.name,
  role: x.role ?? "",
  company: x.company,
  photo: x.photo?.image,
}));
export const employeeStories = filled(data.employeeStory, (x): EmployeeStory => ({ quote: x.quote, name: x.name, role: x.role, photo: x.photo?.image }));

const people = (level: "leadership" | "team") =>
  filled(
    data.person?.filter((p) => p.level === level),
    (p): Person => ({
      name: p.name,
      role: p.role,
      bio: p.bio,
      photo: p.photo?.image,
      experience: p.experience,
      linkedin: p.linkedin,
      ...(level === "leadership" ? { owns: p.points } : { skills: p.points }),
    }),
  );
export const leadership = people("leadership");
export const teamMembers = people("team");

/** The video's ID from any kind of YouTube address. */
const youtubeId = (url: string) => /(?:v=|youtu\.be\/|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(url)?.[1];
const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const lifeEvents = (category: string): LifeEvent[] =>
  (data.lifeEvent ?? [])
    .filter((e) => e.category === category)
    .map((e) => ({
      title: e.title,
      date: e.date && longDate(e.date),
      text: e.text,
      media: (e.media ?? []).map((m): LifeMedia =>
        m.type === "photo"
          ? { type: "photo", image: m.image, alt: m.alt }
          : { type: "video", title: m.title, youtube: m.youtube && youtubeId(m.youtube), file: m.file, poster: m.poster?.image },
      ),
    }));
export const lifeCategories = filled(data.lifeCategory, (x) => ({
  slug: x.slug,
  title: x.title,
  text: x.text,
  icon: iconOf(x) ?? "camera",
  cover: x.cover?.image,
}));

export const jobs = filled(
  data.jobOpening?.filter((j) => j.open !== false),
  (j): Job => ({ id: j.id, title: j.title, team: j.team, place: j.place, experience: j.experience, type: j.type, lookingFor: j.lookingFor }),
);

const questions = (topic: "advertising" | "careers") =>
  filled(
    data.question?.filter((x) => x.topic === topic),
    (x) => ({ q: x.question, a: x.answer }),
  );
export const faqs = questions("advertising");
export const careersFaqs = questions("careers");
export const contactFaqs = filled(
  data.question?.filter((x) => x.topic === "advertising" && x.onContact),
  (x) => ({ q: x.question, a: x.answer }),
);
