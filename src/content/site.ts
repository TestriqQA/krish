/**
 * All copy and data for the design concepts, in one typed file.
 *
 * Every fact here comes from the client's questionnaire, company deck and 2026–27 rate card.
 * Deliberately left out until the client confirms them: prices (never shown publicly),
 * audience / footfall numbers, client names and testimonials.
 *
 * This is the text the website starts with. Whatever the client's team publishes in the CMS replaces it: see
 * `cms.ts` next to this file. To change something on the website, change it in the CMS, not here.
 */
import type { ConceptId, SubPage } from "@/lib/site";
import type { IconName } from "@/components/shared/Icon";
import * as cms from "./cms";
import type { ImageName } from "./media";

/* ------------------------------------------------------------------ Company */

const baseCompany = {
  legalName: "Krish Intratrade Pvt. Ltd.",
  brand: "Krish Outdoor Media",
  short: "KIPL",
  tagline: "People. Places. Possibilities.",
  founded: 2012,
  team: "90+",
  phoneDisplay: "+91 98500 99958",
  phoneHref: "tel:+919850099958",
  whatsapp: "919850099958",
  email: "contactus@kiploutdoormedia.com",
  /** Address of Krish Intratrade's corporate website, with https://. Leave empty until the client confirms it. */
  corporateSite: "" as string,
  offices: [
    {
      label: "Head office",
      city: "Chhatrapati Sambhajinagar",
      lines: ["Plot No. 25, 2nd Floor, #5 Saisakha", "Shardashram Colony", "Chh. Sambhajinagar 431001"],
    },
    {
      label: "Mumbai office",
      city: "Mumbai",
      lines: ["177, Prem Kutir, Ground Floor", "Babu Bhai Chinai Road, near Yogkshema (LIC) Building", "Nariman Point, Mumbai 400021"],
    },
  ],
  social: ["LinkedIn", "Instagram", "Facebook"],
  disclaimer: "Media rights and availability are subject to the applicable authorisation/agreement and inventory status.",
  /** Where job applications go, when it is not `email`. */
  careersEmail: undefined as string | undefined,
  /** Addresses of the company's pages on social media. Without them the icons lead nowhere. */
  socialLinks: undefined as readonly { name: string; url: string }[] | undefined,
} as const;
export const company = { ...baseCompany, ...cms.company };

export const whatsappLink = (text = "Hello Krish Outdoor Media, I would like to enquire about advertising.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ Navigation */

export type NavItem = { label: string; page?: SubPage; hash?: string };

/** Each concept's homepage sections. The inner pages follow in navFor. */
const homeSections: Record<ConceptId, NavItem[]> = {
  1: [
    { label: "Media network", hash: "network" },
    { label: "Formats", hash: "formats" },
    { label: "Coverage", hash: "coverage" },
  ],
  2: [
    { label: "Media network", hash: "network" },
    { label: "Formats", hash: "formats" },
    { label: "Case studies", page: "case-studies" },
  ],
  3: [
    { label: "Plan a campaign", hash: "top" },
    { label: "Media catalogue", hash: "formats" },
    { label: "Placement guide", hash: "placements" },
  ],
};

export const navFor = (id: ConceptId): NavItem[] => [
  ...homeSections[id],
  { label: "About", page: "about" },
  { label: "Team", page: "team" },
  ...(id === 2 ? [{ label: "Careers", page: "careers" } as const] : []),
  { label: "Contact", page: "contact" },
];

/* ------------------------------------------------------------------ Hero slides (Concept 2)
   The homepage banner. Each entry is one slide and will be one document in the CMS, so the client's team can
   add, reorder and replace them. Pictures: 2560 × 1440 px, without text on them. */

export type HeroSlide = {
  id: string;
  /** Short name under the banner, for example "Rail". */
  tab: string;
  label: string;
  /** The heading: a white part and a gold part. */
  title: readonly [plain: string, gold: string];
  text: string;
  image: ImageName;
  imageAlt: string;
  /** An upright version for phones and tablets, 1080 × 1350 px. */
  imagePhone?: ImageName;
  /** A silent video that plays over the picture on tablets and computers. */
  video?: string;
  /** Which part of the picture to keep when it is cropped (CSS object-position). */
  focus: string;
  button: { label: string; hash: string };
};

export const heroSlides: readonly HeroSlide[] = cms.heroSlides ?? [
  {
    id: "road",
    tab: "Road",
    label: "Outdoor and transit media · Maharashtra",
    title: ["Your brand.", "Every journey."],
    text: "Wherever Maharashtra moves, your brand can be seen: at bus stations, on local trains, across city buses and inside metro stations.",
    image: "msrtc-parel-depot",
    imageAlt: "MSRTC buses at the Parel depot in Mumbai, with Krish boards along the building",
    focus: "42% 60%",
    button: { label: "See MSRTC formats", hash: "formats-msrtc" },
  },
  {
    id: "rail",
    tab: "Rail",
    label: "Central Railway · Western Railway",
    title: ["Ride along with", "Mumbai."],
    text: "Train wraps, 960 screens inside local trains, and displays at ticket counters in 77 stations from Mumbai to Surat.",
    image: "csmt-train",
    imageAlt: "A local train at Mumbai CSMT",
    focus: "60% 45%",
    button: { label: "See railway formats", hash: "formats-railway" },
  },
  {
    id: "metro",
    tab: "Metro",
    label: "Nagpur Metro",
    title: ["Light up", "every platform."],
    text: "829 illuminated boards on platforms and concourses in 36 Nagpur Metro stations.",
    image: "nagpur-metro-platform",
    imageAlt: "An illuminated advertising board on a Nagpur Metro platform",
    focus: "55% 50%",
    button: { label: "See metro formats", hash: "formats-nagpur-metro" },
  },
];

/* ------------------------------------------------------------------ Media network */

/**
 * MSRTC bus-stand boards already installed, counted from the client's installation photo records
 * ("Fabric Installation" Drive folder: 427 bus-stand folders in 35 district folders, 423 with photos).
 */
export const msrtcReach: { stands: string; districts: string } = cms.reach ?? { stands: "420+", districts: "35" };

export type NetworkId = "msrtc" | "central-railway" | "western-railway" | "nmmt" | "nagpur-metro";
export type Mode = "Bus" | "Train" | "Metro";

export type Network = {
  id: NetworkId;
  name: string;
  fullName: string;
  mode: Mode;
  region: string;
  headline: string;
  blurb: string;
  /** The one number that sums the network up, with its unit. */
  scale: readonly [value: string, unit: string];
  facts: readonly (readonly [label: string, value: string])[];
  image: ImageName;
  imageAlt: string;
  /** One lead picture and two supporting ones, for richer network panels. */
  gallery: readonly (readonly [image: ImageName, alt: string])[];
  /** The picture behind its panel on Concept 2's homepage, when it is not `image`. */
  face?: ImageName;
};

export const networks: readonly Network[] =
  cms.networks ??
  ([
    {
      id: "msrtc",
      name: "MSRTC",
      fullName: "Maharashtra State Road Transport Corporation",
      mode: "Bus",
      region: `Statewide · ${msrtcReach.districts} districts`,
      headline: `Advertising boards at ${msrtcReach.stands} bus stands`,
      blurb: `Our boards are already up at ${msrtcReach.stands} MSRTC bus stands in ${msrtcReach.districts} districts — at entrances, platforms and waiting areas — and on board MSRTC buses on routes across the state.`,
      scale: [msrtcReach.stands, "bus stands"],
      facts: [
        ["Bus stands", `${msrtcReach.stands} in ${msrtcReach.districts} districts`],
        ["On board", "Grab handles on all routes"],
        ["Formats", "3 available · 6 coming soon"],
      ],
      image: "msrtc-kolhapur-cbs",
      imageAlt: "Krish advertising boards across the bus shelter at Kolhapur central bus stand",
      face: "msrtc-parel-depot",
      gallery: [
        ["msrtc-parel-depot", "MSRTC buses at the Parel depot in Mumbai, with Krish boards along the building"],
        ["msrtc-nagpur-ganeshpeth", "A Krish advertising board over the platform at Nagpur's Ganeshpeth bus stand"],
        ["msrtc-mumbai-central-standee", "A Krish pillar board beside waiting passengers at Mumbai Central bus stand"],
      ],
    },
    {
      id: "central-railway",
      name: "Central Railway",
      fullName: "Central Railway — Mumbai suburban",
      mode: "Train",
      region: "Mumbai suburban",
      headline: "AC and non-AC local train branding",
      blurb: "Put your brand on Mumbai's local trains along the CSMT–Kalyan, Kasara and Karjat corridors — about 121 km of daily commuter traffic.",
      scale: ["6", "local trains"],
      facts: [
        ["Trains", "5 non-AC locals · 1 AC local"],
        ["Corridor", "CSMT–Kalyan, Kasara and Karjat (≈ 121 km)"],
        ["AC local", "14–15 runs every day"],
      ],
      image: "cr-local-train",
      imageAlt: "A Central Railway local train at a Mumbai platform",
      face: "csmt-train",
      gallery: [
        ["csmt-train", "A local train at Mumbai CSMT"],
        ["cr-below-window-wrap", "Below-window advertising wrap on a local train"],
        ["cr-ac-interior", "Interior side panels and route-map branding in an AC local"],
      ],
    },
    {
      id: "western-railway",
      name: "Western Railway",
      fullName: "Western Railway — Mumbai to Surat",
      mode: "Train",
      region: "Mumbai – Surat",
      headline: "Train wraps, in-train screens and station displays",
      blurb: "Exterior train wraps, 960 screens inside local trains, and digital displays at ticket counters in 77 stations from Mumbai to Surat.",
      scale: ["960", "in-train screens"],
      facts: [
        ["Train wraps", "15 non-AC locals"],
        ["In-train screens", "960 (20 trains × 48 screens)"],
        ["Station displays", "77 stations, Mumbai to Surat"],
      ],
      image: "ddis-ticket-counters",
      imageAlt: "Digital advertising screens above Western Railway ticket counters",
      face: "wr-ac-local",
      gallery: [
        ["wr-ac-local", "A Western Railway local train at a platform"],
        ["real-in-train-lcd", "A 27-inch advertising screen inside a local train"],
        ["real-ddis-counters", "Advertising screens above Western Railway ticket counters"],
      ],
    },
    {
      id: "nmmt",
      name: "N.M.M.T.",
      fullName: "Navi Mumbai Municipal Transport",
      mode: "Bus",
      region: "Navi Mumbai · Mumbai · Thane",
      headline: "Bus exterior and interior branding",
      blurb: "150 buses covering Navi Mumbai and key routes into Mumbai, Thane and Borivali — outside the bus and inside the journey.",
      scale: ["150", "buses"],
      facts: [
        ["Fleet", "150 buses"],
        ["Routes", "Navi Mumbai, Mumbai, Thane and Borivali"],
        ["Inside the bus", "Grab handles, seat backs, window-top panels"],
      ],
      image: "nmmt-bus-exterior",
      imageAlt: "An N.M.M.T. bus with a full exterior wrap",
      gallery: [
        ["real-nmmt-window-top", "Window-top advertising panels inside a bus"],
        ["real-nmmt-wrap", "An N.M.M.T. bus with a full exterior wrap, parked at a depot"],
        ["real-nmmt-seat-back", "Seat-back advertising inside an N.M.M.T. bus"],
      ],
    },
    {
      id: "nagpur-metro",
      name: "Nagpur Metro",
      fullName: "Nagpur Metro",
      mode: "Metro",
      region: "Nagpur",
      headline: "Illuminated sign boards",
      blurb: "829 backlit boards on platforms and concourses in 36 metro stations — about 37,350 sq ft of advertising area.",
      scale: ["829", "illuminated boards"],
      facts: [
        ["Boards", "829 illuminated sign boards"],
        ["Stations", "36 metro stations"],
        ["Sizes", "8 × 6 ft (platform) · 8 × 5 ft (concourse)"],
      ],
      image: "nagpur-metro-platform",
      imageAlt: "An illuminated advertising board on a Nagpur Metro platform",
      gallery: [
        ["nagpur-metro-platform", "An illuminated board on a Nagpur Metro platform"],
        ["real-nagpur-platform", "Passengers in front of an illuminated board on a metro platform"],
        ["real-nagpur-concourse", "An illuminated board in a metro concourse"],
      ],
    },
  ] as const);

export const networkById = (id: NetworkId) => networks.find((n) => n.id === id)!;

/* ------------------------------------------------------------------ Formats */

export type FormatKind = "Static" | "Digital" | "Wrap";
export type Placement = "Station" | "Exterior" | "Interior";
export type Region = "statewide" | "mumbai" | "navi-mumbai" | "nagpur" | "surat-corridor";

export type MediaFormat = {
  id: string;
  network: NetworkId;
  name: string;
  short: string;
  kind: FormatKind;
  placement: Placement;
  regions: readonly Region[];
  summary: string;
  /** Headline number for cards and tables, e.g. "960 screens". */
  scale: string;
  specs: readonly (readonly [label: string, value: string])[];
  image: ImageName;
  imageAlt: string;
  status: "available" | "coming-soon";
};

export const formats: readonly MediaFormat[] =
  cms.formats ??
  ([
    /* MSRTC */
    {
      id: "msrtc-bus-stand-branding",
      network: "msrtc",
      name: "Bus-stand advertising boards",
      short: "Bus-stand boards",
      kind: "Static",
      placement: "Station",
      regions: ["statewide"],
      summary: `Framed boards at entrances, platforms, pillars and waiting areas, already installed at ${msrtcReach.stands} MSRTC bus stands.`,
      scale: `${msrtcReach.stands} bus stands`,
      specs: [
        ["Locations", `${msrtcReach.stands} bus stands, ${msrtcReach.districts} districts`],
        ["Placements", "Entrances, platforms, pillars, waiting areas"],
        ["Minimum booking", "500 sq ft at one station, 1 month"],
      ],
      image: "msrtc-kolhapur-waiting",
      imageAlt: "A Krish advertising board above the passenger seating at Kolhapur central bus stand",
      status: "available",
    },
    {
      id: "msrtc-digital-led",
      network: "msrtc",
      name: "Digital LED hoardings at bus stands",
      short: "Digital LED hoardings",
      kind: "Digital",
      placement: "Station",
      regions: ["statewide"],
      summary: "High-impact digital displays at prominent MSRTC bus stations, with flexible spot options.",
      scale: "10-sec spots",
      specs: [
        ["Spot length", "10 seconds"],
        ["File format", "MP4"],
        ["Spots", "Multiple options to suit the campaign"],
      ],
      image: "real-led-hoarding",
      imageAlt: "A digital LED hoarding at an MSRTC bus stand",
      status: "available",
    },
    {
      id: "msrtc-grab-handles",
      network: "msrtc",
      name: "Bus grab handles",
      short: "Grab handles",
      kind: "Static",
      placement: "Interior",
      regions: ["statewide"],
      summary: "Direct engagement with daily passengers on MSRTC buses, on routes all across Maharashtra.",
      scale: "12 per bus",
      specs: [
        ["Per bus", "12 handles"],
        ["Minimum booking", "5 buses per depot"],
        ["Routes", "All routes across Maharashtra"],
      ],
      image: "real-grab-handles",
      imageAlt: "Branded grab handles inside an MSRTC bus",
      status: "available",
    },
    /* Central Railway */
    {
      id: "cr-non-ac-wrap",
      network: "central-railway",
      name: "Non-AC local train wrap",
      short: "Non-AC train wrap",
      kind: "Wrap",
      placement: "Exterior",
      regions: ["mumbai"],
      summary: "Below-window exterior branding that travels Mumbai's Central Railway suburban network all day.",
      scale: "5 trains",
      specs: [
        ["Trains", "5 non-AC locals"],
        ["Area", "Below-window exterior wrap"],
        ["Booking", "Monthly"],
      ],
      image: "cr-local-train",
      imageAlt: "A Central Railway local train at a Mumbai platform",
      status: "available",
    },
    {
      id: "cr-ac-local",
      network: "central-railway",
      name: "AC local: exterior and interior",
      short: "AC local branding",
      kind: "Wrap",
      placement: "Exterior",
      regions: ["mumbai"],
      summary: "360° visibility on an AC local — full exterior wrap, interior side panels and route-map branding.",
      scale: "≈ 121 km",
      specs: [
        ["Train", "AC local, 12 / 15 coaches"],
        ["Route", "CSMT–Kalyan, Kasara, Karjat"],
        ["Options", "Exterior, interior or both"],
      ],
      image: "cr-ac-exterior-wrap",
      imageAlt: "Full exterior advertising wrap on an AC local train",
      status: "available",
    },
    /* Western Railway */
    {
      id: "wr-non-ac-wrap",
      network: "western-railway",
      name: "Non-AC local train wrap",
      short: "Non-AC train wrap",
      kind: "Wrap",
      placement: "Exterior",
      regions: ["mumbai"],
      summary: "Below-window exterior branding across Mumbai's busy Western suburban routes.",
      scale: "15 trains",
      specs: [
        ["Trains", "15 non-AC locals"],
        ["Area", "Below-window exterior wrap"],
        ["Booking", "Monthly"],
      ],
      image: "wr-ac-local",
      imageAlt: "A Western Railway local train at a platform",
      status: "available",
    },
    {
      id: "wr-in-train-screens",
      network: "western-railway",
      name: "Digital screens inside trains",
      short: "In-train screens",
      kind: "Digital",
      placement: "Interior",
      regions: ["mumbai"],
      summary: "27-inch screens inside non-AC locals, playing 10-second spots to a seated, attentive audience.",
      scale: "960 screens",
      specs: [
        ["Screens", "960 (20 trains × 48)"],
        ["Screen", "27-inch LCD"],
        ["Spot / loop", "10 seconds in a 6-minute loop"],
      ],
      image: "in-train-screen",
      imageAlt: "A digital advertising screen inside a Mumbai local train",
      status: "available",
    },
    {
      id: "wr-station-displays",
      network: "western-railway",
      name: "Station digital displays (DDIS)",
      short: "Station displays",
      kind: "Digital",
      placement: "Station",
      regions: ["mumbai", "surat-corridor"],
      summary: "32-inch displays at ticket counters across 77 Western Railway stations, from Mumbai to Surat.",
      scale: "77 stations",
      specs: [
        ["Stations", "77, Mumbai to Surat"],
        ["Screen", "32-inch LCD at UTS / PRS / UCP counters"],
        ["Spot length", "10 seconds"],
      ],
      image: "ddis-ticket-counters",
      imageAlt: "Digital displays above railway ticket counters",
      status: "available",
    },
    /* N.M.M.T. */
    {
      id: "nmmt-exterior-wrap",
      network: "nmmt",
      name: "Bus exterior full wrap",
      short: "Bus full wrap",
      kind: "Wrap",
      placement: "Exterior",
      regions: ["navi-mumbai", "mumbai"],
      summary: "A complete exterior wrap on N.M.M.T. buses across Navi Mumbai and key routes into the city.",
      scale: "150 buses",
      specs: [
        ["Fleet", "150 buses"],
        ["Minimum booking", "5 buses per depot"],
        ["Routes", "Navi Mumbai, Mumbai, Thane, Borivali"],
      ],
      image: "nmmt-bus-exterior",
      imageAlt: "An N.M.M.T. bus with a full exterior advertising wrap",
      status: "available",
    },
    {
      id: "nmmt-interior",
      network: "nmmt",
      name: "Bus interior branding",
      short: "Bus interior",
      kind: "Static",
      placement: "Interior",
      regions: ["navi-mumbai", "mumbai"],
      summary: "Grab handles, seat backs and window-top panels that stay with passengers for the whole journey.",
      scale: "3 touchpoints",
      specs: [
        ["Touchpoints", "Grab handles, seat backs, window top"],
        ["Minimum booking", "5 buses per depot"],
        ["Fleet", "150 buses"],
      ],
      image: "nmmt-seat-back",
      imageAlt: "Seat-back advertising panels inside an N.M.M.T. bus",
      status: "available",
    },
    /* Nagpur Metro */
    {
      id: "nagpur-platform-boards",
      network: "nagpur-metro",
      name: "Illuminated platform boards",
      short: "Platform boards",
      kind: "Static",
      placement: "Station",
      regions: ["nagpur"],
      summary: "Backlit 8 × 6 ft boards on Nagpur Metro platforms, where passengers wait for every train.",
      scale: "8 × 6 ft",
      specs: [
        ["Size", "8 × 6 ft (48 sq ft)"],
        ["Station grades", "SP, A, B and C"],
        ["Print", "Translit / eco-translit, backlit"],
      ],
      image: "nagpur-platform-boards",
      imageAlt: "Illuminated advertising boards on a Nagpur Metro platform",
      status: "available",
    },
    {
      id: "nagpur-concourse-boards",
      network: "nagpur-metro",
      name: "Illuminated concourse boards",
      short: "Concourse boards",
      kind: "Static",
      placement: "Station",
      regions: ["nagpur"],
      summary: "Backlit 8 × 5 ft boards in concourses, staircases and entry–exit areas of 36 metro stations.",
      scale: "8 × 5 ft",
      specs: [
        ["Size", "8 × 5 ft (40 sq ft)"],
        ["Network", "829 boards in 36 stations"],
        ["Print", "Translit / eco-translit, backlit"],
      ],
      image: "nagpur-staircase",
      imageAlt: "An illuminated advertising board in a Nagpur Metro concourse",
      status: "available",
    },
    /* MSRTC — announced, not yet on sale */
    {
      id: "msrtc-hoardings",
      network: "msrtc",
      name: "Traditional hoardings",
      short: "Hoardings",
      kind: "Static",
      placement: "Station",
      regions: ["statewide"],
      summary: "Large-format hoardings at MSRTC bus stations.",
      scale: "Coming soon",
      specs: [],
      image: "hoarding",
      imageAlt: "A large hoarding at a bus station",
      status: "coming-soon",
    },
    {
      id: "msrtc-glow-signs",
      network: "msrtc",
      name: "Glow sign boards",
      short: "Glow signs",
      kind: "Static",
      placement: "Station",
      regions: ["statewide"],
      summary: "Backlit boards inside bus-station waiting areas.",
      scale: "Coming soon",
      specs: [],
      image: "glow-sign",
      imageAlt: "A glow sign board inside a bus station",
      status: "coming-soon",
    },
    {
      id: "msrtc-bus-wrap",
      network: "msrtc",
      name: "Bus full wrap",
      short: "Bus full wrap",
      kind: "Wrap",
      placement: "Exterior",
      regions: ["statewide"],
      summary: "Full exterior wraps on MSRTC buses.",
      scale: "Coming soon",
      specs: [],
      image: "bus-full-wrap",
      imageAlt: "An MSRTC bus with a full exterior wrap",
      status: "coming-soon",
    },
    {
      id: "msrtc-electronic-media",
      network: "msrtc",
      name: "Electronic media",
      short: "Electronic media",
      kind: "Digital",
      placement: "Station",
      regions: ["statewide"],
      summary: "Digital screens inside bus stations.",
      scale: "Coming soon",
      specs: [],
      image: "electronic-media",
      imageAlt: "A digital screen inside a bus station",
      status: "coming-soon",
    },
    {
      id: "msrtc-av-announcements",
      network: "msrtc",
      name: "Audio / visual announcement systems",
      short: "AV announcements",
      kind: "Digital",
      placement: "Station",
      regions: ["statewide"],
      summary: "Sponsored announcement systems at bus terminals.",
      scale: "Coming soon",
      specs: [],
      image: "av-announcement",
      imageAlt: "A display totem at a bus terminus",
      status: "coming-soon",
    },
    {
      id: "msrtc-in-bus-led",
      network: "msrtc",
      name: "In-bus LED displays",
      short: "In-bus LED",
      kind: "Digital",
      placement: "Interior",
      regions: ["statewide"],
      summary: "LED screens on board MSRTC buses.",
      scale: "Coming soon",
      specs: [],
      image: "in-bus-led",
      imageAlt: "An LED display inside a bus",
      status: "coming-soon",
    },
  ] as const);

export const liveFormats = formats.filter((f) => f.status === "available");
export const upcomingFormats = formats.filter((f) => f.status === "coming-soon");
export const formatsFor = (id: NetworkId) => formats.filter((f) => f.network === id);

/* ------------------------------------------------------------------ Numbers (inventory facts only) */

type Card = { title: string; text: string };

export const stats: readonly { value: string; label: string; detail: string }[] =
  cms.stats ??
  ([
    { value: msrtcReach.stands, label: "MSRTC bus stands", detail: `Boards installed in ${msrtcReach.districts} districts` },
    { value: "21", label: "local trains to brand", detail: "Central and Western lines" },
    { value: "960", label: "screens inside trains", detail: "Western Railway locals" },
    { value: "77", label: "stations with digital displays", detail: "Mumbai to Surat" },
    { value: "829", label: "illuminated metro boards", detail: "36 Nagpur Metro stations" },
    { value: "150", label: "N.M.M.T. buses", detail: "Navi Mumbai, Mumbai, Thane" },
  ] as const);

/* ------------------------------------------------------------------ Why Krish */

export const strengths: readonly Card[] =
  cms.strengths ??
  ([
    {
      title: "Authorised media access",
      text: "Advertising media across major transit networks, handled by one team from the first call to the last day of the campaign.*",
    },
    {
      title: "Road + rail",
      text: "Bus stations, buses, local trains and metro stations planned together, so your budget follows the commuter rather than the contract.",
    },
    {
      title: "Traditional + digital",
      text: "Static boards, full wraps and digital screens in one media ecosystem — mix formats without juggling suppliers.",
    },
    {
      title: "Statewide execution",
      text: `Boards already installed at ${msrtcReach.stands} bus stands in ${msrtcReach.districts} districts, backed by KIPL's 90+ professionals on the ground.`,
    },
    {
      title: "End-to-end capability",
      text: "Planning, execution, monitoring and maintenance all sit with us, so one partner is accountable for the result.",
    },
  ] as const);

export const journey = [
  { title: "Awareness", text: "at transit points" },
  { title: "High visibility", text: "across journeys" },
  { title: "Stronger brand impact", text: "through repetition" },
  { title: "Lasting recall", text: "in people's minds" },
] as const;

export const process: readonly Card[] =
  cms.process ??
  ([
    {
      title: "Share your brief",
      text: "Tell us the markets, audience and dates you have in mind. A short call or a WhatsApp message is enough to start.",
    },
    {
      title: "Get a media plan",
      text: "We recommend networks, formats and locations, and send a customised quotation for your campaign.",
    },
    {
      title: "Production and approvals",
      text: "Artwork checks, printing, mounting and installation — plus the transport authority's approval of your creative.",
    },
    {
      title: "Go live, stay visible",
      text: "Your campaign goes up on schedule and our team monitors and maintains it until the last day.",
    },
  ] as const);

export const sectors: readonly string[] =
  cms.sectors ??
  ([
    "FMCG",
    "Banking and finance",
    "Real estate",
    "Education",
    "Government and public sector",
    "Regional and national brands",
    "Media and advertising agencies",
  ] as const);

/* ------------------------------------------------------------------ About / divisions */

const baseAbout = {
  lead: "Krish Intratrade Pvt. Ltd. is a Maharashtra-based technology, infrastructure and media company, incorporated in 2012.",
  body: "For more than a decade KIPL has delivered large-scale projects for government and public-sector organisations. Krish Outdoor Media is its dedicated outdoor and transit advertising division, built on the same statewide execution capability.",
  facts: [
    ["2012", "Established"],
    ["90+", "Dedicated professionals"],
    ["2", "Offices: Chh. Sambhajinagar and Mumbai"],
    ["Statewide", "Execution capability"],
  ],
} as const;
export const about = { ...baseAbout, ...cms.about };

export const divisions: readonly { title: string; items: readonly string[]; current: boolean }[] =
  cms.divisions ??
  ([
    {
      title: "Media and advertising",
      items: ["Transit and outdoor media", "Digital out-of-home", "MSRTC, railway, bus and metro advertising"],
      current: true,
    },
    { title: "Government technology", items: ["e-Challan systems", "Cyber forensic lab", "Aadhaar services"], current: false },
    { title: "Digital infrastructure", items: ["Variable messaging systems", "IT and ICT infrastructure", "Digital systems"], current: false },
    { title: "Statewide operations", items: ["Citizen facilitation centres", "Third-party audits", "Training and field support"], current: false },
  ] as const);

/** Krish Intratrade's public-sector work, as stated in the client's presentation (slide 3). */
export const publicWork: readonly { value: string; label: string }[] =
  cms.publicWork ??
  ([
    { value: "6,500+", label: "POS devices deployed for e-Challan" },
    { value: "14", label: "Lok Adalats supported, assisting the recovery of more than ₹615 crore" },
    { value: "35+", label: "people in the statewide support team" },
  ] as const);

/* ------------------------------------------------------------------ FAQ (no prices, by design) */

export const faqs: readonly { q: string; a: string }[] =
  cms.faqs ??
  ([
    {
      q: "Which advertising media do you offer?",
      a: "Transit and outdoor media on five networks: MSRTC bus stations and buses across Maharashtra, Central Railway and Western Railway local trains and stations, N.M.M.T. buses in Navi Mumbai, and illuminated boards in Nagpur Metro stations. Formats include signboards, train and bus wraps, interior branding and digital screens.",
    },
    {
      q: "Where is your media located?",
      a: `MSRTC boards are installed at ${msrtcReach.stands} bus stands in ${msrtcReach.districts} districts, from Mumbai and Pune to Nagpur and Kolhapur. Central Railway branding runs on the CSMT–Kalyan, Kasara and Karjat corridors. Western Railway media covers Mumbai's western suburbs, with station displays in 77 stations up to Surat. N.M.M.T. buses serve Navi Mumbai, Mumbai, Thane and Borivali, and our metro boards are in 36 Nagpur Metro stations.`,
    },
    {
      q: "How is pricing worked out?",
      a: "Rates depend on the network, the format, the location category, how long you book and how many units you take. Share your brief and our sales team will send a quotation built for your campaign.",
    },
    {
      q: "What is the minimum booking?",
      a: "Most media is booked for a minimum of one month, subject to availability. Some formats also have a minimum quantity — for example 500 sq ft at a single bus station, or five buses per depot for bus branding.",
    },
    {
      q: "What do you need from us for the creative?",
      a: "Approved artwork in the size and format of the media you book. Digital screens run 10-second spots supplied as MP4 files. We share an exact specification sheet with every quotation.",
    },
    {
      q: "Do you handle printing and installation?",
      a: "Yes. Printing, mounting and installation are arranged by our team and quoted alongside the media, and we monitor and maintain the display for the length of the campaign.",
    },
    {
      q: "Does my advertisement need approval?",
      a: "Yes. All advertisements are subject to the guidelines and permissions of the respective transport authority. We guide you through that approval before the campaign goes live.",
    },
  ] as const);

/* ------------------------------------------------------------------ Coverage map */

export type City = {
  id: string;
  name: string;
  lon: number;
  lat: number;
  networks: readonly NetworkId[];
  /** Label placement relative to the dot. */
  label?: "left" | "right" | "top" | "bottom";
  /** Different placement on phones, where the map is small and edge labels would be cut off. */
  labelPhone?: "left" | "right" | "top" | "bottom";
  major?: boolean;
};

const baseCities: readonly City[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    lon: 72.88,
    lat: 19.07,
    networks: ["msrtc", "central-railway", "western-railway", "nmmt"],
    label: "left",
    labelPhone: "bottom",
    major: true,
  },
  { id: "navi-mumbai", name: "Navi Mumbai", lon: 73.1, lat: 18.9, networks: ["msrtc", "nmmt"], label: "bottom" },
  { id: "thane", name: "Thane · Kalyan", lon: 73.12, lat: 19.28, networks: ["msrtc", "central-railway", "nmmt"], label: "right" },
  { id: "pune", name: "Pune", lon: 73.86, lat: 18.52, networks: ["msrtc"], label: "right", major: true },
  { id: "nashik", name: "Nashik", lon: 73.79, lat: 20.0, networks: ["msrtc"], label: "right", major: true },
  { id: "sambhajinagar", name: "Chh. Sambhajinagar", lon: 75.34, lat: 19.88, networks: ["msrtc"], label: "top", major: true },
  { id: "nagpur", name: "Nagpur", lon: 79.09, lat: 21.15, networks: ["msrtc", "nagpur-metro"], label: "bottom", major: true },
  { id: "kolhapur", name: "Kolhapur", lon: 74.24, lat: 16.7, networks: ["msrtc"], label: "right", major: true },
  { id: "solapur", name: "Solapur", lon: 75.91, lat: 17.66, networks: ["msrtc"], label: "right", major: true },
  { id: "amravati", name: "Amravati", lon: 77.75, lat: 20.93, networks: ["msrtc"], label: "top", major: true },
  { id: "nanded", name: "Nanded", lon: 77.32, lat: 19.15, networks: ["msrtc"], label: "right" },
  { id: "jalgaon", name: "Jalgaon", lon: 75.57, lat: 21.0, networks: ["msrtc"], label: "top" },
  { id: "latur", name: "Latur", lon: 76.57, lat: 18.4, networks: ["msrtc"], label: "right" },
  { id: "ratnagiri", name: "Ratnagiri", lon: 73.3, lat: 16.99, networks: ["msrtc"], label: "right" },
  { id: "chandrapur", name: "Chandrapur", lon: 79.3, lat: 19.95, networks: ["msrtc"], label: "left" },
  { id: "ahilyanagar", name: "Ahilyanagar", lon: 74.74, lat: 19.09, networks: ["msrtc"], label: "right" },
  { id: "satara", name: "Satara", lon: 74.0, lat: 17.69, networks: ["msrtc"], label: "right" },
  { id: "akola", name: "Akola", lon: 77.0, lat: 20.71, networks: ["msrtc"], label: "bottom" },
  { id: "dhule", name: "Dhule", lon: 74.78, lat: 20.9, networks: ["msrtc"], label: "top" },
  // more district towns where MSRTC boards are installed (from the installation photo records)
  { id: "yavatmal", name: "Yavatmal", lon: 78.12, lat: 20.39, networks: ["msrtc"], label: "right" },
  { id: "wardha", name: "Wardha", lon: 78.6, lat: 20.74, networks: ["msrtc"], label: "left" },
  { id: "sangli", name: "Sangli", lon: 74.58, lat: 16.85, networks: ["msrtc"], label: "top" },
  { id: "beed", name: "Beed", lon: 75.76, lat: 18.99, networks: ["msrtc"], label: "bottom" },
  { id: "parbhani", name: "Parbhani", lon: 76.77, lat: 19.27, networks: ["msrtc"], label: "top" },
  { id: "jalna", name: "Jalna", lon: 75.88, lat: 19.84, networks: ["msrtc"], label: "right" },
  { id: "buldhana", name: "Buldhana", lon: 76.18, lat: 20.53, networks: ["msrtc"], label: "right" },
  { id: "washim", name: "Washim", lon: 77.13, lat: 20.11, networks: ["msrtc"], label: "right" },
  { id: "hingoli", name: "Hingoli", lon: 77.15, lat: 19.72, networks: ["msrtc"], label: "right" },
  { id: "gondia", name: "Gondia", lon: 80.2, lat: 21.46, networks: ["msrtc"], label: "left" },
  { id: "bhandara", name: "Bhandara", lon: 79.65, lat: 21.17, networks: ["msrtc"], label: "right" },
  { id: "gadchiroli", name: "Gadchiroli", lon: 80.0, lat: 20.18, networks: ["msrtc"], label: "right" },
  { id: "nandurbar", name: "Nandurbar", lon: 74.24, lat: 21.37, networks: ["msrtc"], label: "top" },
  { id: "palghar", name: "Palghar", lon: 72.77, lat: 19.7, networks: ["msrtc"], label: "right" },
  { id: "alibag", name: "Alibag", lon: 72.87, lat: 18.64, networks: ["msrtc"], label: "bottom" },
  { id: "dharashiv", name: "Dharashiv", lon: 76.04, lat: 18.19, networks: ["msrtc"], label: "right" },
  { id: "sindhudurg", name: "Kudal", lon: 73.68, lat: 16.03, networks: ["msrtc"], label: "right" },
] as const;
/** Towns from the CMS. Where a name goes on phones is a matter of layout, so that stays here. */
export const cities: readonly City[] = cms.cities?.map((c) => ({ ...c, labelPhone: baseCities.find((b) => b.id === c.id)?.labelPhone })) ?? baseCities;

export const coverage: readonly { network: NetworkId; where: string }[] = cms.coverage ?? [
  { network: "msrtc", where: `${msrtcReach.stands} bus stands in ${msrtcReach.districts} districts, across all of Maharashtra` },
  { network: "central-railway", where: "Mumbai CSMT to Kalyan, Kasara and Karjat" },
  { network: "western-railway", where: "Mumbai's western suburbs, and 77 stations up to Surat" },
  { network: "nmmt", where: "Navi Mumbai, with routes into Mumbai, Thane and Borivali" },
  { network: "nagpur-metro", where: "36 metro stations across Nagpur" },
];

/* ------------------------------------------------------------------ Gallery */

/**
 * "On the ground" pictures. MSRTC entries are real installation photos (with the bus stand in `network`);
 * the other networks still use representative visuals from the client's deck.
 */
export const gallery: readonly { image: ImageName; alt: string; format: string; network: string }[] = cms.gallery ?? [
  {
    image: "msrtc-vasai-navghar",
    alt: "A long Krish advertising board along the bus shelter at Vasai Navghar bus stand",
    format: "Bus-stand boards",
    network: "MSRTC · Vasai",
  },
  {
    image: "msrtc-sambhajinagar-cbs",
    alt: "A Krish board beside the platform destination sign at Chhatrapati Sambhajinagar central bus stand, above waiting passengers",
    format: "Bus-stand boards",
    network: "MSRTC · Chh. Sambhajinagar",
  },
  { image: "in-train-screen", alt: "A digital screen inside a local train", format: "In-train screens", network: "Western Railway" },
  {
    image: "msrtc-mumbai-central",
    alt: "A Krish advertising board across the front of Mumbai Central bus stand",
    format: "Bus-stand boards",
    network: "MSRTC · Mumbai Central",
  },
  { image: "nagpur-metro-platform", alt: "A backlit board on a metro platform", format: "Platform boards", network: "Nagpur Metro" },
  {
    image: "msrtc-nashik-mahamarg",
    alt: "A Krish board above the platform entrance at Nashik Mahamarg bus stand, with passengers below",
    format: "Bus-stand boards",
    network: "MSRTC · Nashik",
  },
  { image: "nmmt-bus-exterior", alt: "A fully wrapped N.M.M.T. bus", format: "Bus full wrap", network: "N.M.M.T." },
  {
    image: "msrtc-swargate",
    alt: "A large Krish advertising board at Swargate bus stand in Pune",
    format: "Bus-stand boards",
    network: "MSRTC · Pune Swargate",
  },
];

/** More real bus-stand photos, one per city, for the MSRTC showcase strip. */
export const installations: readonly { image: ImageName; alt: string; city: string; stand: string }[] = cms.installations ?? [
  { image: "msrtc-nanded-gate", alt: "A Krish board over the entrance gate of Nanded central bus stand", city: "Nanded", stand: "Central bus stand" },
  { image: "msrtc-thane-khopat", alt: "A Krish board under the canopy at Khopat bus stand, Thane", city: "Thane", stand: "Khopat" },
  { image: "msrtc-wardha", alt: "A Krish advertising board on a wall at Wardha bus stand", city: "Wardha", stand: "Wardha bus stand" },
  { image: "msrtc-jalgaon-standee", alt: "A Krish pillar board among waiting passengers at Jalgaon bus stand", city: "Jalgaon", stand: "New bus stand" },
  { image: "msrtc-nanded-bus", alt: "An MSRTC bus pulling in below a Krish board at Nanded bus stand", city: "Nanded", stand: "Central bus stand" },
  { image: "msrtc-chandrapur-platform", alt: "Krish boards over the platforms at Chandrapur bus stand", city: "Chandrapur", stand: "Chandrapur bus stand" },
];

/* ------------------------------------------------------------------ About page */

const baseAboutPage = {
  image: "key-visual" as ImageName,
  imageAlt: "Maharashtra's buses and trains connected across the state",
  lead: "Krish Intratrade Pvt. Ltd. is a Maharashtra-based technology, infrastructure and media company. Krish Outdoor Media is its outdoor and transit advertising division.",
  story: [
    "KIPL was incorporated in 2012. For more than a decade it has delivered large-scale projects for government and public-sector organisations across Maharashtra: work that needs careful planning, reliable execution and people on the ground in every district.",
    "Krish Outdoor Media builds on that capability. It brings MSRTC bus stations and buses, Central and Western Railway local trains and stations, N.M.M.T. buses and Nagpur Metro stations together under one media partner, so a brand can reach Maharashtra's commuters through a single team.",
  ],
  milestones: [
    {
      when: "2012",
      title: "Krish Intratrade is incorporated",
      text: "A Maharashtra-based company focused on technology, infrastructure and statewide operations.",
    },
    {
      when: "A decade of delivery",
      title: "Statewide projects for the public sector",
      text: "Government technology, digital infrastructure and citizen services, delivered across Maharashtra.",
    },
    {
      when: "Today",
      title: "Krish Outdoor Media",
      text: "A dedicated outdoor and transit media division across five networks, from Mumbai's local trains to Nagpur Metro.",
    },
  ],
  values: [
    { title: "Innovation", text: "New formats and digital media that keep brands visible as Maharashtra's transit networks grow." },
    { title: "Collaboration", text: "Close work with transport authorities, agencies and brand teams to deliver every campaign properly." },
    { title: "Impact", text: "Media placed where people are every day, for visibility that turns into lasting recall." },
  ],
  pillars: ["Technology", "Infrastructure", "Digital solutions", "Operational excellence"],
} as const;
export const aboutPage = { ...baseAboutPage, ...cms.aboutPage };

/* ------------------------------------------------------------------ Team page
   Leadership names, photographs and designations are not in the client's material yet,
   so the profiles below are clearly marked placeholders.                              */

const baseTeamPage = {
  lead: "More than 90 professionals across Maharashtra plan, install, monitor and maintain the media your brand runs on.",
  facts: [
    ["90+", "Dedicated professionals"],
    ["35+", "Statewide support team"],
    ["2", "Offices: Chh. Sambhajinagar and Mumbai"],
    ["Statewide", "Execution capability"],
  ],
  leaders: [
    { role: "Managing Director", text: "Leads Krish Intratrade's strategy across technology, infrastructure and media." },
    { role: "Director, Outdoor Media", text: "Heads Krish Outdoor Media and its work with the transport networks." },
    { role: "Head of Sales", text: "Works with brands and agencies on media plans and quotations." },
    { role: "Head of Operations", text: "Oversees production, installation, monitoring and maintenance statewide." },
  ],
  functions: [
    {
      title: "Sales and client servicing",
      text: "Your first point of contact. Understands the brief, shares media options and prepares the quotation.",
      icon: "users",
    },
    { title: "Media planning", text: "Recommends networks, formats and locations to match your audience, markets and dates.", icon: "route" },
    {
      title: "Production and installation",
      text: "Artwork checks, printing, mounting and installation to each transport authority's specifications.",
      icon: "layers",
    },
    { title: "Monitoring and maintenance", text: "Keeps every display in place and in good condition until the last day of the campaign.", icon: "eye" },
    { title: "Statewide field support", text: "A support team of 35+ people on the ground, so campaigns run the same way in every district.", icon: "pin" },
  ] satisfies { title: string; text: string; icon: IconName }[],
  workflow: ["Planning", "Execution", "Monitoring", "Maintenance"],
  careers: "We are growing with Maharashtra's transit networks. If you would like to work with us, write to us with a little about yourself.",
  note: "Leadership profiles are placeholders. Names, photographs and designations will come from Krish Intratrade.",
} as const;
export const teamPage = { ...baseTeamPage, ...cms.teamPage };

/* ------------------------------------------------------------------ People (Concept 2)
   The client has not sent names, photographs or profiles yet. Roles and descriptions below are drafts.
   Fill in `name`, `photo`, `experience` and `linkedin` as they arrive: each one replaces its own placeholder. */

/**
 * Sample people, testimonials and staff stories, so the client can review the design with something in it.
 * None of them exist. SET THIS TO FALSE BEFORE THE WEBSITE GOES LIVE. Real content always wins over a sample.
 */
export const showSamples: boolean = true;

/** A drawn portrait for a sample, see src/components/c2/Avatar.tsx. */
export type AvatarLook = {
  skin: 0 | 1 | 2 | 3;
  hair: "short" | "side" | "curly" | "long" | "bun";
  wear: "suit" | "blazer" | "shirt" | "kurta";
  colour: "navy" | "plum" | "gold" | "white" | "grey";
  back: 0 | 1 | 2 | 3;
  beard?: boolean;
  glasses?: boolean;
  grey?: boolean;
};

export type Person = {
  avatar?: AvatarLook;
  /** Shown while `showSamples` is on and there is no real name yet. */
  sample?: { name: string; bio: string; experience?: string; linkedin: string; avatar: AvatarLook };
  role: string;
  bio: string;
  name?: string;
  /** An image listed in src/content/media.ts. */
  photo?: ImageName;
  /** For example "20+ years of experience". */
  experience?: string;
  linkedin?: string;
  /** Leadership cards: what this person is responsible for. */
  owns?: readonly string[];
  /** Team cards: two or three short areas of work. */
  skills?: readonly string[];
};

const orSample = (p: Person): Person => (showSamples && !p.name && p.sample ? { ...p, ...p.sample } : p);

const leaders: readonly Person[] = [
  {
    role: "Managing Director",
    sample: {
      name: "Rajesh Kulkarni",
      experience: "25+ years of experience",
      bio: "Leads Krish Intratrade's strategy across technology, infrastructure and media, and stays close to the partnerships behind every network.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 1, hair: "side", grey: true, wear: "suit", colour: "navy", back: 2, glasses: true },
    },
    bio: "Leads Krish Intratrade's strategy across technology, infrastructure and media.",
    owns: ["Company strategy and growth", "Technology, infrastructure and media divisions", "Long-term partnerships"],
  },
  {
    role: "Chief Executive Officer",
    sample: {
      name: "Meera Joshi",
      experience: "18+ years of experience",
      bio: "Runs the company from day to day and keeps every division working to the same standard, from the first brief to the last report.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 0, hair: "long", wear: "blazer", colour: "plum", back: 1 },
    },
    bio: "Runs the company from day to day and keeps every division working to the same standard.",
    owns: ["Day-to-day running of the company", "Teams and offices across Maharashtra", "Quality of delivery"],
  },
  {
    role: "Director, Outdoor Media",
    sample: {
      name: "Arvind Patil",
      experience: "15+ years of experience",
      bio: "Heads Krish Outdoor Media and its work with the transport networks, so brands get the right locations at the right time.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 2, hair: "short", beard: true, wear: "suit", colour: "grey", back: 0 },
    },
    bio: "Heads Krish Outdoor Media and its work with the transport networks.",
    owns: ["Media across all five transport networks", "Coordination with transport authorities", "Campaign standards, from planning to maintenance"],
  },
];

const members: readonly Person[] = [
  {
    role: "Head of Sales",
    sample: {
      name: "Sneha Rao",
      bio: "Works with brands and agencies on media plans and quotations.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 3, hair: "bun", wear: "blazer", colour: "navy", back: 1 },
    },
    bio: "Works with brands and agencies on media plans and quotations.",
    skills: ["Client servicing", "Quotations", "Agencies"],
  },
  {
    role: "Head of Operations",
    sample: {
      name: "Vikram Shinde",
      bio: "Oversees production, installation, monitoring and maintenance statewide.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 1, hair: "short", beard: true, wear: "shirt", colour: "white", back: 0 },
    },
    bio: "Oversees production, installation, monitoring and maintenance statewide.",
    skills: ["Operations", "Statewide delivery"],
  },
  {
    role: "Media Planning Lead",
    sample: {
      name: "Kavita More",
      bio: "Matches networks, formats and locations to each brand's audience and dates.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 2, hair: "long", glasses: true, wear: "kurta", colour: "gold", back: 3 },
    },
    bio: "Matches networks, formats and locations to each brand's audience and dates.",
    skills: ["Media planning", "Networks", "Formats"],
  },
  {
    role: "Production and Installation Lead",
    sample: {
      name: "Imran Shaikh",
      bio: "Takes approved artwork through printing, mounting and installation.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 0, hair: "curly", beard: true, wear: "shirt", colour: "plum", back: 2 },
    },
    bio: "Takes approved artwork through printing, mounting and installation.",
    skills: ["Artwork checks", "Printing", "Installation"],
  },
  {
    role: "Monitoring and Maintenance Lead",
    sample: {
      name: "Rohan Deshmukh",
      bio: "Makes sure displays stay in place and in good condition while a campaign runs.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 1, hair: "side", glasses: true, wear: "shirt", colour: "grey", back: 1 },
    },
    bio: "Makes sure displays stay in place and in good condition while a campaign runs.",
    skills: ["Site checks", "Repairs"],
  },
  {
    role: "Field Support Lead",
    sample: {
      name: "Anita Gaikwad",
      bio: "Coordinates the support team on the ground across the districts.",
      linkedin: "https://www.linkedin.com/",
      avatar: { skin: 2, hair: "bun", wear: "kurta", colour: "white", back: 0 },
    },
    bio: "Coordinates the support team on the ground across the districts.",
    skills: ["Field teams", "District support"],
  },
];

export const leadership = cms.leadership ?? leaders.map(orSample);
export const teamMembers = cms.teamMembers ?? members.map(orSample);

/** Empty once the real people are in the CMS. */
export const peopleNote =
  cms.leadership && cms.teamMembers
    ? ""
    : `${showSamples ? "Sample profiles, for design review. " : ""}Names, photographs, designations and experience will come from Krish Intratrade.`;

/* ------------------------------------------------------------------ Team activities
   The client wants to show events, celebrations and team building. Photos and captions have not
   been supplied yet, so each entry only names the kind of picture that belongs there.        */

/** One photograph or video. Videos are best kept on YouTube (give the ID from the address); a file in /public also works. */
export type LifeMedia =
  { type: "photo"; image: ImageName; alt: string } | { type: "video"; title: string; youtube?: string; file?: string; poster?: ImageName };

/** One event: a heading, two or three lines, and any number of photographs and videos. The first photograph is its cover. */
export type LifeEvent = { title: string; date?: string; text: string; media: readonly LifeMedia[] };

/** Only Krish's own events belong here, never pictures of another company's. */
export type LifeCategory = {
  slug: string;
  title: string;
  text: string;
  icon: IconName;
  /** Without one, the first photograph of the first event is used. */
  cover?: ImageName;
  events: readonly LifeEvent[];
  /** AI-generated pictures, shown while `showSamples` is on and there are no events. `more` fills the small frames. */
  sample?: { cover: ImageName; more: ImageName };
};

const lifeItems: readonly LifeCategory[] = [
  {
    slug: "corporate-events",
    title: "Corporate events",
    text: "Company meets, launches and milestones.",
    icon: "megaphone",
    sample: { cover: "sample-corporate-events", more: "sample-corporate-events" },
    events: [],
  },
  {
    slug: "celebrations",
    title: "Celebrations",
    text: "Festivals and special days at our offices.",
    icon: "calendar",
    sample: { cover: "sample-celebrations", more: "sample-celebrations-rangoli" },
    events: [],
  },
  {
    slug: "employee-engagement",
    title: "Employee engagement",
    text: "Activities that bring our teams together.",
    icon: "users",
    sample: { cover: "sample-employee-engagement", more: "sample-employee-engagement" },
    events: [],
  },
  {
    slug: "team-building",
    title: "Team building",
    text: "Outings and days away from the desk.",
    icon: "route",
    sample: { cover: "sample-team-building", more: "sample-team-building" },
    events: [],
  },
];

export const teamLife = {
  lead: cms.lifeLead ?? "The people behind the boards: how we celebrate, learn and work together.",
  items: (cms.lifeCategories ?? lifeItems).map((c): LifeCategory => ({
    ...c,
    sample: lifeItems.find((x) => x.slug === c.slug)?.sample,
    events: cms.lifeEvents(c.slug),
  })),
  note: `${showSamples ? "Sample images, for design review" : "Illustrations"}. Photographs, videos, dates and descriptions will come from Krish Intratrade.`,
};
/** True once every section has a cover or an event of its own; the note about samples is then left out. */
export const lifeIsReal = teamLife.items.every((c) => c.cover || c.events.length > 0);

/* ------------------------------------------------------------------ Testimonials
   Never write these ourselves. Add an entry only when the client has sent the real words
   and the person quoted has agreed to be named; the placeholders then disappear.         */

export type Testimonial = { quote: string; name: string; role: string; company: string; photo?: ImageName; avatar?: AvatarLook };
const clientTestimonials: readonly Testimonial[] = cms.testimonials ?? [];

/** Invented, for design review only. */
const sampleTestimonials: readonly Testimonial[] = [
  {
    quote: "Buses, trains and station screens, all planned with one person instead of five vendors. That made our launch much simpler.",
    name: "Nikhil Mehta",
    role: "Marketing Manager",
    company: "FMCG brand",
    avatar: { skin: 3, hair: "short", wear: "suit", colour: "plum", back: 2 },
  },
  {
    quote: "Our boards went up on the agreed date, and we received photographs from every location without having to ask.",
    name: "Farah Khan",
    role: "Brand Lead",
    company: "Real estate company",
    avatar: { skin: 0, hair: "long", wear: "blazer", colour: "gold", back: 0 },
  },
  {
    quote: "Clear advice on where to advertise, quick answers, and a quotation that was easy to understand.",
    name: "Suresh Pawar",
    role: "Director",
    company: "Education institute",
    avatar: { skin: 2, hair: "side", grey: true, glasses: true, wear: "shirt", colour: "white", back: 1 },
  },
];

export const testimonials: readonly Testimonial[] = clientTestimonials.length > 0 || !showSamples ? clientTestimonials : sampleTestimonials;
/** True while the testimonials on the page are invented ones. */
export const testimonialsAreSamples = testimonials === sampleTestimonials;
export const testimonialSlots = 3;

/* ------------------------------------------------------------------ Case studies
   `cases` holds work we can show. `caseSlots` are empty places for campaigns the client still has to send. */

export type CaseStudy = {
  slug: string;
  title: string;
  network: NetworkId;
  kind: string;
  summary: string;
  image: ImageName;
  imageAlt: string;
  facts: readonly (readonly [value: string, label: string])[];
  /** Two or three sentences that open the page. */
  intro: string;
  /** The campaign in short: who, where, what and for how long. */
  brief: readonly (readonly [label: string, value: string])[];
  /** The task, the idea, the work and the result; each with one or more paragraphs. */
  story: readonly { title: string; text: readonly string[] }[];
  /** Every kind of media in the campaign, with a picture and the reason for choosing it. */
  media: readonly { title: string; detail: string; text: string; image: ImageName; imageAlt: string }[];
  /** How the campaign ran, step by step. */
  steps: { title: string; items: readonly { when: string; title: string; text: string }[] };
  /** Advice for a brand that is planning something similar. */
  tips: readonly { title: string; text: string }[];
  /** Results that only the advertiser can supply; listed on the page as "to come". */
  pending?: readonly string[];
  /** Which part of the picture to keep when it is cropped (CSS object-position). */
  focus?: string;
  /** Anything the client still has to confirm, shown on the page while it is a draft. */
  draftNote?: string;
  /** An invented campaign, for design review only. */
  sample?: boolean;
};

const realCases: readonly CaseStudy[] = cms.cases ?? [
  {
    slug: "msrtc-bus-stands",
    title: `Boards at ${msrtcReach.stands} bus stands`,
    network: "msrtc",
    kind: "Network installation",
    summary: `Krish advertising boards installed at MSRTC bus stands in ${msrtcReach.districts} districts of Maharashtra.`,
    image: "msrtc-kolhapur-cbs",
    imageAlt: "Krish advertising boards across the bus shelter at Kolhapur central bus stand",
    facts: [
      [msrtcReach.stands, "MSRTC bus stands"],
      [msrtcReach.districts, "Districts covered"],
      ["4", "Kinds of placement"],
    ],
    intro: `From Mumbai Central to Chandrapur, Krish boards stand where Maharashtra waits for its bus. This is the largest part of our network: ${msrtcReach.stands} bus stands, in cities, district headquarters and smaller towns.`,
    brief: [
      ["Network", "Maharashtra State Road Transport Corporation (MSRTC)"],
      ["Where", `${msrtcReach.stands} bus stands in ${msrtcReach.districts} districts`],
      ["Media", "Framed advertising boards"],
      ["Placements", "Entrances, platforms, pillars and waiting areas"],
      ["Our part", "Printing, mounting, monitoring and maintenance"],
    ],
    story: [
      {
        title: "The task",
        text: [
          "Put advertising boards in place at MSRTC bus stands across Maharashtra, from big-city depots to district towns.",
          "No two bus stands are alike. Some have long shelters with many platforms, others a single building with one waiting hall, so one standard position would not work everywhere.",
        ],
      },
      {
        title: "The idea",
        text: [
          "Follow the passenger. People enter through the gate, look for their platform, and then wait. A board at each of these points meets them more than once in a single visit.",
        ],
      },
      {
        title: "The work",
        text: [
          "Framed boards went up at entrances, over platforms, on pillars and in waiting areas. Each position was chosen to suit the building.",
          "The finished boards were photographed on site, bus stand by bus stand. The pictures on this page come from those records.",
        ],
      },
      {
        title: "The result",
        text: [
          `Boards now stand at ${msrtcReach.stands} bus stands in ${msrtcReach.districts} districts, ready to carry advertisers' campaigns.`,
          "A brand can book one town, one region or the whole state, and deal with a single partner for all of it.",
        ],
      },
    ],
    media: [
      {
        title: "Entrances",
        detail: "Seen on the way in",
        text: "Large boards over the gate or across the front of the building, in view of passengers and of the road outside.",
        image: "msrtc-mumbai-central",
        imageAlt: "A Krish advertising board across the front of Mumbai Central bus stand",
      },
      {
        title: "Platforms",
        detail: "Seen while boarding",
        text: "Boards above the platforms, close to the destination signs that every passenger looks for.",
        image: "msrtc-nagpur-ganeshpeth",
        imageAlt: "A Krish advertising board over the platform at Nagpur's Ganeshpeth bus stand",
      },
      {
        title: "Pillars",
        detail: "Seen at eye level",
        text: "Upright boards on the pillars, right beside the people who are standing and waiting.",
        image: "msrtc-mumbai-central-standee",
        imageAlt: "A Krish pillar board beside waiting passengers at Mumbai Central bus stand",
      },
      {
        title: "Waiting areas",
        detail: "Seen for longest",
        text: "Boards above the seating, where passengers have the time to read a complete message.",
        image: "msrtc-kolhapur-waiting",
        imageAlt: "A Krish advertising board above the passenger seating at Kolhapur central bus stand",
      },
    ],
    steps: {
      title: "How your campaign goes up",
      items: [
        { when: "Step 1", title: "Choose the places", text: "Tell us the towns and districts you want. We recommend bus stands and positions." },
        { when: "Step 2", title: "Approve the artwork", text: "We check the artwork and arrange the transport authority's approval." },
        { when: "Step 3", title: "Print and mount", text: "Our team prints the artwork and mounts it at every bus stand in the plan." },
        { when: "Step 4", title: "Look after it", text: "We monitor and maintain the display until the last day of the campaign." },
      ],
    },
    tips: [
      { title: "Start with one region", text: "A group of neighbouring districts makes a brand feel present everywhere in that area." },
      { title: "Keep the message short", text: "A name, one promise and one way to get in touch can be read by someone who is walking past." },
      { title: "Use the local language", text: "Marathi artwork reaches the widest audience at bus stands outside the big cities." },
    ],
    draftNote:
      "Draft. We wrote this text from the installation records. The wording, the bus-stand and district counts, and the project dates are to be confirmed by Krish Intratrade.",
  },
];

/**
 * Invented campaigns that show how a case study will look. The media in them are the ones Krish really offers
 * (see `formats`); the brands, dates and quantities are made up, and no results are claimed. Shown only while
 * `showSamples` is on.
 */
const sampleCases: readonly CaseStudy[] = [
  {
    slug: "sample-train-wrap",
    sample: true,
    title: "A snack brand rides the Central line",
    network: "central-railway",
    kind: "Train wrap",
    summary: "Five local trains carried a new snack through Mumbai's central suburbs for eight weeks.",
    image: "cr-local-train",
    imageAlt: "A Central Railway local train at a platform",
    focus: "50% 25%",
    facts: [
      ["5", "Non-AC local trains"],
      ["8", "Weeks on the line"],
      ["1", "Design across every coach"],
    ],
    intro:
      "A new snack needed to be known in Mumbai quickly. Instead of buying many small spaces, the brand took one big one that moves: the outside of five Central Railway locals.",
    brief: [
      ["Advertiser", "A food brand (sample)"],
      ["Aim", "Make a new product known"],
      ["Audience", "Office-goers and students"],
      ["Media", "Below-window wrap on 5 non-AC locals"],
      ["Where", "CSMT to Kalyan, Kasara and Karjat"],
      ["Duration", "8 weeks"],
    ],
    story: [
      {
        title: "The task",
        text: [
          "A food brand was launching a new snack in Mumbai and wanted office-goers to notice it on the way to work and again on the way home.",
          "The product was unknown and the shelf was crowded. People had to recognise the pack before they saw it in a shop.",
        ],
      },
      {
        title: "The idea",
        text: [
          "Use the side of the train as a moving poster. A below-window wrap sits at eye level for everyone waiting on the platform.",
          "Because the same trains run up and down the line all day, the same people see the same pack again and again, without the brand having to choose one station over another.",
        ],
      },
      {
        title: "The work",
        text: [
          "The first design had four messages. We asked for one: a large picture of the pack, the name and three words about the taste. A train is in view for only a few seconds.",
          "We checked the artwork against the railway's specifications, printed it, and wrapped the trains one after another so that all five started together. During the campaign our team inspected the wraps and replaced panels that were damaged.",
        ],
      },
      {
        title: "The result",
        text: [
          "All five trains stayed on the line with a complete, clean wrap for the full eight weeks, and the same design was used in shops along the route.",
          "In a real case study, reach and sales figures from the advertiser will appear here.",
        ],
      },
    ],
    media: [
      {
        title: "Below-window wrap",
        detail: "5 trains · every coach",
        text: "A long band of colour along the whole train. It is large enough to be read from the opposite platform.",
        image: "cr-below-window-wrap",
        imageAlt: "Below-window advertising wrap on a local train",
      },
      {
        title: "The platform as the audience",
        detail: "CSMT to Kalyan, Kasara and Karjat",
        text: "Every stop brings the wrap in front of a new crowd, at the moment when all eyes are on the arriving train.",
        image: "csmt-train",
        imageAlt: "A local train at Mumbai CSMT",
      },
    ],
    steps: {
      title: "How it ran",
      items: [
        { when: "Weeks 1–2", title: "Plan and design", text: "Trains reserved, artwork reduced to one message and fitted to the coach drawings." },
        { when: "Week 3", title: "Approve and print", text: "The railway approved the design and the vinyl went to print." },
        { when: "Week 4", title: "Wrap", text: "Five trains wrapped, checked and photographed before the start date." },
        { when: "Weeks 5–12", title: "On the line", text: "Eight weeks of daily running, with regular checks and repairs." },
      ],
    },
    tips: [
      { title: "One message per train", text: "A passing train gives you a few seconds. Show the product, the name and nothing else." },
      { title: "Book for repetition", text: "Several weeks on a few trains work harder than a few days on many." },
      { title: "Match the shop", text: "Use the same picture in stores, so that people recognise what they saw on the platform." },
    ],
    pending: ["People reached", "Change in sales", "Photographs of the wrapped trains"],
  },
  {
    slug: "sample-in-train-screens",
    sample: true,
    title: "A home launch on 480 screens",
    network: "western-railway",
    kind: "In-train screens",
    summary: "A ten-second film about a new housing project played inside ten local trains.",
    image: "in-train-screen",
    imageAlt: "A digital advertising screen inside a Mumbai local train",
    focus: "50% 22%",
    facts: [
      ["480", "Screens in 10 trains"],
      ["10 sec", "Length of the film"],
      ["6 min", "Between two showings"],
    ],
    intro:
      "Choosing a home is a long decision, and a train journey gives people time to think. A developer used the screens inside ten Western Railway locals to introduce a project before the site office opened.",
    brief: [
      ["Advertiser", "A housing developer (sample)"],
      ["Aim", "Bring visitors to a new site office"],
      ["Audience", "Families in the western suburbs"],
      ["Media", "In-train screens and ticket-counter displays"],
      ["Where", "Western Railway suburban line"],
      ["Duration", "6 weeks"],
    ],
    story: [
      {
        title: "The task",
        text: [
          "A developer wanted families who travel through the western suburbs to hear about a new project before the site office opened.",
          "Newspaper and online advertisements were already planned. What was missing was a medium that meets the same people every day, close to where they live.",
        ],
      },
      {
        title: "The idea",
        text: [
          "Commuters sit in front of the same screen for half an hour or more. A short film with one clear message can be seen several times in a single journey.",
          "Ticket counters added a second moment: people standing in a queue, with a screen right above the window.",
        ],
      },
      {
        title: "The work",
        text: [
          "The film ran in a six-minute loop on 48 screens in each of ten trains, which means up to ten showings an hour on every screen. It was made to work without sound: large type, one picture of the building and the name of the station nearby.",
          "After the opening weekend, a second version with the site address replaced the first. Because the media is digital, nothing had to be printed again.",
        ],
      },
      {
        title: "The result",
        text: [
          "The project had been on 480 screens for three weeks before the first visitor arrived, and the message changed on the day the site office opened.",
          "In a real case study, enquiries and site visits from the advertiser will appear here.",
        ],
      },
    ],
    media: [
      {
        title: "Screens inside trains",
        detail: "480 screens · 27-inch · 10-second film",
        text: "The main medium. Passengers sit or stand near the screen for the whole ride, so the film is seen more than once.",
        image: "real-in-train-lcd",
        imageAlt: "A 27-inch advertising screen inside a local train",
      },
      {
        title: "Screens at ticket counters",
        detail: "32-inch · 10-second film",
        text: "The same film above the ticket windows at stations close to the project, for people who live in the area.",
        image: "real-ddis-counters",
        imageAlt: "Advertising screens above Western Railway ticket counters",
      },
    ],
    steps: {
      title: "How it ran",
      items: [
        { when: "Week 1", title: "Plan", text: "Ten trains and the stations nearest to the project chosen together with the developer." },
        { when: "Week 2", title: "Film", text: "Two ten-second versions prepared as MP4 files, checked on a real screen and approved." },
        { when: "Weeks 3–5", title: "Before the opening", text: "Version one: the building, the area and the opening date." },
        { when: "Weeks 6–8", title: "After the opening", text: "Version two: the site address and an invitation to visit." },
      ],
    },
    tips: [
      { title: "Make it work without sound", text: "Large type and one picture. If it is clear on a silent phone, it is clear in a train." },
      { title: "Plan two versions", text: "A digital film can be exchanged during the campaign, so use a different message for each phase." },
      { title: "Name the station", text: "People judge a home by its distance from the train. Say it in the first three seconds." },
    ],
    pending: ["Enquiries received", "Visits to the site office", "Photographs from the trains"],
  },
  {
    slug: "sample-metro-boards",
    sample: true,
    title: "Admissions season in Nagpur Metro",
    network: "nagpur-metro",
    kind: "Illuminated boards",
    summary: "A college reached students on platforms and concourses in twelve metro stations.",
    image: "nagpur-metro-platform",
    imageAlt: "An illuminated advertising board on a Nagpur Metro platform",
    focus: "75% 50%",
    facts: [
      ["12", "Metro stations"],
      ["36", "Illuminated boards"],
      ["6", "Weeks of admissions"],
    ],
    intro:
      "For a few weeks every year, students and parents in Nagpur talk about little else than admissions. A college used that time to be present in twelve metro stations, on the way to school, coaching class and home.",
    brief: [
      ["Advertiser", "A college (sample)"],
      ["Aim", "More applications before the closing date"],
      ["Audience", "Students aged 16 to 20, and their parents"],
      ["Media", "36 illuminated boards"],
      ["Where", "12 Nagpur Metro stations"],
      ["Duration", "6 weeks"],
    ],
    story: [
      {
        title: "The task",
        text: [
          "A college wanted to stay in front of students and parents in Nagpur while they were choosing where to apply.",
          "Many colleges advertise in the same weeks, mostly in newspapers. This one wanted a place where it would not stand next to its competitors.",
        ],
      },
      {
        title: "The idea",
        text: [
          "Pick the stations closest to schools, coaching classes and hostels, and use backlit boards that are easy to read while waiting for a train.",
          "Then give each place its own job: the concourse announces the college, and the platform, where people wait, explains the courses.",
        ],
      },
      {
        title: "The work",
        text: [
          "We combined 24 platform boards of 8 × 6 ft with 12 concourse boards of 8 × 5 ft: 1,632 sq ft of lit advertising in all.",
          "All boards shared one colour and one photograph, so that they were recognised as a series. Halfway through, we changed the artwork to show the closing date in large type.",
        ],
      },
      {
        title: "The result",
        text: [
          "The college was visible at both ends of the journey for the whole season, in a third of the city's 36 metro stations.",
          "In a real case study, the number of applications will appear here.",
        ],
      },
    ],
    media: [
      {
        title: "Platform boards",
        detail: "24 boards · 8 × 6 ft",
        text: "For reading. Courses, fees and a QR code, at the place where people stand and wait.",
        image: "nagpur-platform-boards",
        imageAlt: "Illuminated advertising boards on a Nagpur Metro platform",
      },
      {
        title: "Staircase and concourse boards",
        detail: "8 boards · 8 × 5 ft",
        text: "For noticing. The name of the college and one photograph, seen while walking to the train.",
        image: "nagpur-staircase",
        imageAlt: "An illuminated advertising board in a Nagpur Metro concourse",
      },
      {
        title: "Entry and exit boards",
        detail: "4 boards · 8 × 5 ft",
        text: "The last reminder on the way out, at the stations nearest to the campus.",
        image: "nagpur-entry",
        imageAlt: "An illuminated advertising board near the entrance of a Nagpur Metro station",
      },
    ],
    steps: {
      title: "How it ran",
      items: [
        { when: "Week 1", title: "Choose stations", text: "Twelve stations picked from a map of schools, coaching classes and hostels." },
        { when: "Week 2", title: "Print", text: "Artwork approved and printed on backlit film in two sizes." },
        { when: "Weeks 3–5", title: "Introduce", text: "First artwork: the college, its courses and the QR code." },
        { when: "Weeks 6–8", title: "Remind", text: "Second artwork: the closing date in large type on all 36 boards." },
      ],
    },
    tips: [
      { title: "Book before the season", text: "Good stations are in demand when results come out. Reserve them early." },
      { title: "Talk to parents too", text: "Students notice the picture, parents read the facts. Leave room for both." },
      { title: "Change the artwork once", text: "A new version halfway through makes people look again, just before they decide." },
    ],
    pending: ["Applications received", "Scans of the QR code", "Photographs from the stations"],
  },
  {
    slug: "sample-bus-wrap",
    sample: true,
    title: "A new app takes the bus",
    network: "nmmt",
    kind: "Bus wrap and interior",
    summary: "Twenty wrapped N.M.M.T. buses introduced a payments app to Navi Mumbai, outside and inside.",
    image: "nmmt-bus-exterior",
    imageAlt: "An N.M.M.T. bus with a full exterior advertising wrap",
    focus: "45% 50%",
    facts: [
      ["20", "N.M.M.T. buses"],
      ["4", "Placements on each bus"],
      ["3", "Months on the road"],
    ],
    intro:
      "A payments app was ready for Navi Mumbai, but Navi Mumbai did not know it yet. Twenty N.M.M.T. buses carried the name through the city, and explained the app to the people on board.",
    brief: [
      ["Advertiser", "A payments app (sample)"],
      ["Aim", "Make the name known and get installs"],
      ["Audience", "Daily bus passengers and shopkeepers"],
      ["Media", "Full wrap, grab handles, seat backs, window tops"],
      ["Where", "Navi Mumbai, with routes to Mumbai and Thane"],
      ["Duration", "3 months"],
    ],
    story: [
      {
        title: "The task",
        text: [
          "A payments app was new to Navi Mumbai. People had to recognise the name first, and then understand what the app does.",
          "One advertisement could not do both. A name needs size; an explanation needs time.",
        ],
      },
      {
        title: "The idea",
        text: [
          "Let the outside of the bus make the name known, and let the inside explain it. Passengers have time to read; people on the road do not.",
          "The bus also passes the places where the app is used: markets, stations and small shops along the route.",
        ],
      },
      {
        title: "The work",
        text: [
          "Twenty buses received a full exterior wrap in one strong colour with the name in very large letters.",
          "Inside, three simple steps were spread over the ride: grab handles showed the name, seat backs showed how to install the app, and window-top panels showed how to pay a shopkeeper. A QR code on the seat backs led straight to the download.",
        ],
      },
      {
        title: "The result",
        text: [
          "The same bus did two jobs on every trip, for three months: an advertisement for the street and a short lesson for the passenger.",
          "In a real case study, app installs from the area will appear here.",
        ],
      },
    ],
    media: [
      {
        title: "Full exterior wrap",
        detail: "20 buses",
        text: "The name, as large as the bus allows. Seen by traffic, pedestrians and shops along the route.",
        image: "real-nmmt-wrap",
        imageAlt: "An N.M.M.T. bus with a full exterior wrap, parked at a depot",
      },
      {
        title: "Grab handles",
        detail: "Inside the bus",
        text: "Close to the hand and the eye of every standing passenger. Name and logo only.",
        image: "nmmt-grab-handles",
        imageAlt: "Branded grab handles inside an N.M.M.T. bus",
      },
      {
        title: "Seat backs",
        detail: "Inside the bus",
        text: "Right in front of a seated passenger: how to install the app, with a QR code.",
        image: "real-nmmt-seat-back",
        imageAlt: "Seat-back advertising inside an N.M.M.T. bus",
      },
      {
        title: "Window-top panels",
        detail: "Inside the bus",
        text: "A row of small pictures along the bus that shows how to pay, one step per panel.",
        image: "real-nmmt-window-top",
        imageAlt: "Window-top advertising panels inside a bus",
      },
    ],
    steps: {
      title: "How it ran",
      items: [
        { when: "Weeks 1–2", title: "Plan and design", text: "Depots and routes chosen; one design system made for all four placements." },
        { when: "Weeks 3–4", title: "Print and fit", text: "Twenty buses wrapped and fitted inside, depot by depot." },
        { when: "Month 1", title: "Make the name known", text: "The wraps start on all twenty buses, together with the grab handles." },
        { when: "Months 2–3", title: "Explain the app", text: "Seat backs and window tops renewed with a first-payment offer." },
      ],
    },
    tips: [
      { title: "Outside for the name, inside for the details", text: "Do not repeat the same artwork. Each side of the bus has a different reader." },
      { title: "Stay with one depot", text: "Buses from one depot share routes, so the same neighbourhood sees them more often." },
      { title: "Put the QR code within reach", text: "A seat back can be scanned while sitting. A moving bus cannot." },
    ],
    pending: ["App installs in Navi Mumbai", "Scans of the QR code", "Photographs of the buses"],
  },
];

/** The samples leave as soon as there is a second real one. They also need their network to exist. */
export const cases: readonly CaseStudy[] =
  showSamples && realCases.length < 2 ? [...realCases, ...sampleCases.filter((c) => networks.some((n) => n.id === c.network))] : realCases;

export const caseSlots: readonly { title: string; image: ImageName; imageAlt: string; focus: string }[] = [
  { title: "Train campaign", image: "tile-train-wrap", imageAlt: "A Mumbai local train at a platform", focus: "50% 40%" },
  { title: "Digital screen campaign", image: "real-in-train-lcd", imageAlt: "An advertising screen inside a local train", focus: "50% 40%" },
];

/** What each campaign needs before it can be published. */
export const caseNeeds = "Brand name with permission, campaign dates, locations, photographs and results";

/* ------------------------------------------------------------------ Careers page (Concept 2)
   The client has not sent vacancies, staff photographs, quotes, benefits, job levels or hiring steps yet.
   Everything marked "sample" or "placeholder" below is also marked on the page. Replace it, never just unmark it. */

/** One of the teams on the Team page; a vacancy belongs to one of them. */
export type TeamName = string;

export const jobPlaces = ["Chh. Sambhajinagar", "Mumbai", "On the ground, statewide"] as const;

export type Job = {
  id: string;
  title: string;
  team: TeamName;
  place: (typeof jobPlaces)[number];
  /** For example "2 to 4 years". */
  experience?: string;
  /** For example "Full time". */
  type?: string;
  lookingFor?: readonly string[];
  /** Shows the layout only. Not a real vacancy. */
  sample?: boolean;
};

export const jobs: readonly Job[] = cms.jobs ?? [
  { id: "sales", title: "Client servicing role", team: "Sales and client servicing", place: "Mumbai", sample: true },
  { id: "planning", title: "Media planning role", team: "Media planning", place: "Mumbai", sample: true },
  { id: "production", title: "Production role", team: "Production and installation", place: "Chh. Sambhajinagar", sample: true },
  { id: "monitoring", title: "Monitoring role", team: "Monitoring and maintenance", place: "On the ground, statewide", sample: true },
  { id: "field", title: "Field support role", team: "Statewide field support", place: "On the ground, statewide", sample: true },
];

/** Employees' own words. Add one only when the person has written it and agreed to be shown. */
export type EmployeeStory = { quote: string; name: string; role: string; photo?: ImageName; avatar?: AvatarLook };
const realStories: readonly EmployeeStory[] = cms.employeeStories ?? [];

/** Invented, for design review only. */
const sampleStories: readonly EmployeeStory[] = [
  {
    quote: "Every brief is a puzzle: which network, which city, which week. I like seeing the answer on a train a month later.",
    name: "Tanvi Kale",
    role: "Media planning",
    avatar: { skin: 0, hair: "bun", glasses: true, wear: "blazer", colour: "white", back: 0 },
  },
  {
    quote: "I started with printing files and now I plan the whole installation. People here teach you if you ask.",
    name: "Sameer Jadhav",
    role: "Production",
    avatar: { skin: 1, hair: "curly", wear: "shirt", colour: "navy", back: 1 },
  },
  {
    quote: "My office is a different bus stand every day. When a board looks right, thousands of people see my work.",
    name: "Ganesh Bhosale",
    role: "Field support",
    avatar: { skin: 2, hair: "short", beard: true, wear: "kurta", colour: "gold", back: 3 },
  },
];

export const employeeStories: readonly EmployeeStory[] = realStories.length > 0 || !showSamples ? realStories : sampleStories;
export const storiesAreSamples = employeeStories === sampleStories;
export const storySlots = ["Someone from sales or planning", "Someone from production", "Someone from the field team"] as const;

type WallTile = { image: ImageName } | { value: string; label: string };

const baseCareersPage = {
  lead: "Help brands reach people at Maharashtra's bus stands, on its trains and in its metro stations.",
  /** The moving wall in the hero: real installation photographs and confirmed numbers. */
  wall: [
    [{ image: "msrtc-parel-depot" }, { value: "90+", label: "colleagues" }, { image: "msrtc-kolhapur-waiting" }, { value: "2", label: "offices" }],
    [
      { value: "5", label: "transit networks" },
      { image: "msrtc-swargate" },
      { value: "35+", label: "in the statewide support team" },
      { image: "msrtc-nanded-bus" },
    ],
  ] as WallTile[][],
  day: [
    {
      when: "Morning",
      title: "Plan",
      text: "Sales and planning go through new briefs and match them to networks, formats and dates.",
      image: "msrtc-mumbai-central",
    },
    { when: "Midday", title: "Prepare", text: "Production checks the artwork and gets it ready for printing.", image: "msrtc-wardha" },
    { when: "Afternoon", title: "Put it up", text: "The installation crew mounts the boards at the bus stand, depot or station.", image: "msrtc-thane-khopat" },
    {
      when: "Evening",
      title: "Check it",
      text: "Field support makes sure every display is in place and in good condition.",
      image: "msrtc-chandrapur-platform",
    },
  ] satisfies { when: string; title: string; text: string; image: ImageName }[],
  dayNote: "An example, based on how our five teams share a campaign. Every role and every day is different.",
  fieldWork: "Our support team works at bus stands, depots and stations across Maharashtra.",
  levels: ["Trainee", "Executive", "Senior executive", "Team lead", "Manager"],
  levelsNote: "Example levels. Krish Intratrade will confirm the real ones.",
  benefits: [
    { title: "Learning and training", icon: "layers" },
    { title: "Pay and leave", icon: "calendar" },
    { title: "Health and safety", icon: "shield" },
    { title: "Recognition", icon: "users" },
  ] as { title: string; text?: string; icon: IconName }[],
  hiring: [
    { title: "Apply", text: "Send the form on this page with your CV.", icon: "send" },
    { title: "First call", text: "A short talk about you and the role.", icon: "phone" },
    { title: "Interview", text: "Meet the team you would work with.", icon: "users" },
    { title: "Offer", text: "We agree the details and a start date.", icon: "check" },
  ] satisfies { title: string; text: string; icon: IconName }[],
  /** A question without an answer is shown as waiting for the client. */
  faqs: [
    {
      q: "Where would I work?",
      a: "We have offices in Chhatrapati Sambhajinagar and at Nariman Point, Mumbai. Our support team works on the ground across Maharashtra.",
    },
    { q: "No opening matches what I do. Can I still apply?", a: 'Yes. Choose "Any suitable role" in the form and tell us what you would like to do.' },
    { q: "Do you take freshers?" },
    { q: "Do you offer internships?" },
  ] as { q: string; a?: string }[],
} as const;
const answered = cms.careersFaqs;
export const careersPage = {
  ...baseCareersPage,
  /** Set in the CMS once the levels, benefits and hiring steps are final. */
  confirmed: false,
  ...cms.careersPage,
  // questions without an answer stay until the CMS has them, but only while we are still collecting content
  faqs: answered ? [...answered, ...(showSamples ? baseCareersPage.faqs.filter((f) => !f.a && !answered.some((x) => x.q === f.q)) : [])] : baseCareersPage.faqs,
};

/** Opens an email about a job. The client still has to confirm which inbox should receive applications. */
export const careersMail = `mailto:${company.careersEmail ?? company.email}?subject=${encodeURIComponent("Careers at Krish Outdoor Media")}`;

/* ------------------------------------------------------------------ Contact page */

const baseContactPage = {
  lead: "Tell us where you want to be seen. Our sales team will reply with media options and a quotation built for your campaign.",
  next: [
    { title: "We review your brief", text: "Our sales team reads every enquiry, and may call you to understand the campaign better." },
    { title: "We check availability", text: "We confirm which locations and dates are open across the networks you are interested in." },
    { title: "You receive a quotation", text: "A customised quotation covering media, production and timelines for your campaign." },
  ],
} as const;
export const contactPage = { ...baseContactPage, ...cms.contactPage };

/** Directions link for an office (opens Google Maps with the address). */
export const directionsLink = (lines: readonly string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(", "))}`;

/** The questions most useful on the contact page: pricing, minimum booking, creative. */
export const contactFaqs = cms.contactFaqs ?? faqs.slice(2, 5);
