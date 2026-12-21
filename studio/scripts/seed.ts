/**
 * Puts the text and pictures that the website started with into the CMS.
 *
 *   npx sanity login
 *   npx sanity exec scripts/seed.ts --with-user-token            (shows what it would do)
 *   npx sanity exec scripts/seed.ts --with-user-token -- --write (does it)
 *
 * Run it inside the studio folder. It only creates what does not exist yet, so it never overwrites the team's own changes.
 * The invented samples (people, testimonials, stories, campaigns, jobs, events) are not copied.
 */
import { createReadStream, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";
import * as site from "../../src/content/site";

const snapshot = JSON.parse(readFileSync(resolve("../src/content/cms.json"), "utf8"));
if (snapshot.companyDetails) {
  console.error("src/content/cms.json already has content from the CMS, so the starting texts are hidden behind it. Nothing was done.");
  process.exit(1);
}

const write = process.argv.includes("--write");
const client = getCliClient({ apiVersion: "2025-02-19" });

type Doc = { _id: string; _type: string } & Record<string, unknown>;
const docs: Doc[] = [];

/* ------------------------------------------------------------------ Pictures */

const uploads = new Map<string, Promise<string>>();
/** Uploads a picture once, and returns its ID in the CMS. */
function upload(name: string) {
  if (!uploads.has(name)) {
    const file = resolve(`../public/images/${name}.webp`);
    uploads.set(
      name,
      write
        ? client.assets.upload("image", createReadStream(file), { filename: `${name}.webp` }).then((a) => a._id)
        : Promise.resolve(readFileSync(file)).then(() => `dry-run-${name}`),
    );
  }
  return uploads.get(name)!;
}

/** `focus` is a CSS position such as "42% 60%". */
async function picture(name: string, alt: string, focus?: string, type = "image") {
  const [x, y] = (focus ?? "").split(" ").map((n) => parseFloat(n) / 100);
  return {
    _type: type,
    asset: { _type: "reference", _ref: await upload(name) },
    alt,
    ...(focus ? { hotspot: { _type: "sanity.imageHotspot", x, y, width: 0.3, height: 0.3 } } : {}),
  };
}

/* ------------------------------------------------------------------ Small helpers */

let counter = 0;
const key = () => `k${(counter++).toString(36).padStart(4, "0")}`;
const reference = (id: string) => ({ _type: "reference", _ref: id });
const slug = (current: string) => ({ _type: "slug", current });
const networkId = (id: string) => `network-${id}`;
const pairs = (list: readonly (readonly [string, string])[], first: string, second: string) =>
  list.map(([a, b]) => ({ _key: key(), _type: "pair", [first]: a, [second]: b }));
const facts = (list: readonly (readonly [string, string])[]) => pairs(list, "value", "label");
const specs = (list: readonly (readonly [string, string])[]) => pairs(list, "label", "value");
const cards = (list: readonly { title: string; text?: string; icon?: string; when?: string }[]) =>
  list.map(({ title, text, icon, when }) => ({ _key: key(), _type: "card", title, ...(when && { when }), ...(text && { text }), ...(icon && { icon }) }));

/** Adds a list of documents in this order; the team can sort them by dragging. */
function sorted(list: Doc[]) {
  let rank = LexoRank.min().genNext().genNext();
  for (const doc of list) {
    docs.push({ ...doc, orderRank: rank.toString() });
    rank = rank.genNext().genNext();
  }
}

/* ------------------------------------------------------------------ Content */

async function collect() {
  const { company, about, aboutPage, teamPage, careersPage, contactPage } = site;

  docs.push(
    {
      _id: "companyDetails",
      _type: "companyDetails",
      legalName: company.legalName,
      brand: company.brand,
      tagline: company.tagline,
      phone: company.phoneDisplay,
      whatsapp: company.whatsapp,
      email: company.email,
      offices: company.offices.map((o) => ({ _key: key(), _type: "office", label: o.label, city: o.city, address: [...o.lines] })),
      busStands: site.msrtcReach.stands,
      districts: site.msrtcReach.districts,
      disclaimer: company.disclaimer,
    },
    {
      _id: "homePage",
      _type: "homePage",
      stats: site.stats.map((s) => ({ _key: key(), _type: "stat", ...s })),
      strengths: cards(site.strengths),
      process: cards(site.process),
      sectors: [...site.sectors],
      aboutLead: about.lead,
      aboutBody: about.body,
    },
    {
      _id: "aboutPage",
      _type: "aboutPage",
      lead: aboutPage.lead,
      story: [...aboutPage.story],
      facts: facts(about.facts),
      milestones: cards(aboutPage.milestones),
      values: cards(aboutPage.values),
      divisions: site.divisions.map((d) => ({ _key: key(), _type: "division", title: d.title, items: [...d.items], current: d.current })),
      publicWork: site.publicWork.map((w) => ({ _key: key(), _type: "pair", ...w })),
    },
    {
      _id: "teamPage",
      _type: "teamPage",
      lead: teamPage.lead,
      facts: facts(teamPage.facts),
      functions: cards(teamPage.functions),
      lifeLead: site.teamLife.lead,
    },
    {
      _id: "careersPage",
      _type: "careersPage",
      lead: careersPage.lead,
      day: await Promise.all(
        careersPage.day.map(async (d) => ({
          _key: key(),
          _type: "dayPart",
          when: d.when,
          title: d.title,
          text: d.text,
          image: await picture(d.image, altOf(d.image)),
        })),
      ),
      fieldWork: careersPage.fieldWork,
      levels: [...careersPage.levels],
      benefits: cards(careersPage.benefits),
      hiring: cards(careersPage.hiring),
      confirmed: false,
    },
    { _id: "contactPage", _type: "contactPage", lead: contactPage.lead, next: cards(contactPage.next) },
  );

  sorted(
    await Promise.all(
      site.heroSlides.map(async (s) => ({
        _id: `slide-${s.id}`,
        _type: "heroSlide",
        tab: s.tab,
        label: s.label,
        titlePlain: s.title[0],
        titleGold: s.title[1],
        text: s.text,
        image: await picture(s.image, s.imageAlt, s.focus),
        buttonLabel: s.button.label,
        buttonTarget: s.button.hash,
      })),
    ),
  );

  sorted(
    await Promise.all(
      site.networks.map(async (n) => ({
        _id: networkId(n.id),
        _type: "network",
        name: n.name,
        slug: slug(n.id),
        fullName: n.fullName,
        mode: n.mode,
        region: n.region,
        headline: n.headline,
        blurb: n.blurb,
        scaleValue: n.scale[0],
        scaleUnit: n.scale[1],
        facts: specs(n.facts),
        coverage: site.coverage.find((c) => c.network === n.id)?.where,
        image: await picture(n.image, n.imageAlt),
        ...(n.face && { panel: await picture(n.face, altOf(n.face)) }),
        gallery: await Promise.all(n.gallery.map(async ([image, alt]) => ({ _key: key(), ...(await picture(image, alt, undefined, "photo")) }))),
      })),
    ),
  );

  sorted(
    await Promise.all(
      site.formats.map(async (f) => ({
        _id: `format-${f.id}`,
        _type: "mediaFormat",
        name: f.name,
        short: f.short,
        slug: slug(f.id),
        network: reference(networkId(f.network)),
        status: f.status,
        kind: f.kind,
        placement: f.placement,
        regions: [...f.regions],
        summary: f.summary,
        ...(f.status === "available" && { scale: f.scale }),
        specs: specs(f.specs),
        image: await picture(f.image, f.imageAlt),
      })),
    ),
  );

  sorted([
    ...(await Promise.all(
      site.gallery.map(async (g) => {
        const [name, city] = g.network.split(" · ");
        const network = site.networks.find((n) => n.name === name);
        if (!network) throw new Error(`Unknown network: ${g.network}`);
        return {
          _id: `photo-${g.image}`,
          _type: "groundPhoto",
          image: await picture(g.image, g.alt),
          ...(city && { city }),
          format: g.format,
          network: reference(networkId(network.id)),
          featured: true,
        };
      }),
    )),
    ...(await Promise.all(
      site.installations.map(async (p) => ({
        _id: `photo-${p.image}`,
        _type: "groundPhoto",
        image: await picture(p.image, p.alt),
        city: p.city,
        place: p.stand,
        format: "Bus-stand boards",
        network: reference(networkId("msrtc")),
        featured: false,
      })),
    )),
  ]);

  docs.push(
    ...site.cities.map((c) => ({
      _id: `town-${c.id}`,
      _type: "town",
      name: c.name,
      location: { _type: "geopoint", lat: c.lat, lng: c.lon },
      networks: c.networks.map((n) => ({ _key: key(), ...reference(networkId(n)) })),
      major: c.major ?? false,
      label: c.label ?? "right",
    })),
  );

  sorted(
    await Promise.all(
      site.cases
        .filter((c) => !c.sample)
        .map(async (c) => {
          const part = (title: string) => [...(c.story.find((s) => s.title === title)?.text ?? [])];
          return {
            _id: `case-${c.slug}`,
            _type: "caseStudy",
            title: c.title,
            slug: slug(c.slug),
            network: reference(networkId(c.network)),
            kind: c.kind,
            summary: c.summary,
            image: await picture(c.image, c.imageAlt, c.focus),
            facts: facts(c.facts),
            permission: true, // Krish's own boards, no advertiser involved
            draftNote: c.draftNote,
            intro: c.intro,
            brief: specs(c.brief),
            task: part("The task"),
            idea: part("The idea"),
            work: part("The work"),
            result: part("The result"),
            media: await Promise.all(
              c.media.map(async (m) => ({
                _key: key(),
                _type: "usedMedia",
                title: m.title,
                detail: m.detail,
                text: m.text,
                image: await picture(m.image, m.imageAlt),
              })),
            ),
            stepsTitle: c.steps.title,
            steps: cards(c.steps.items),
            tips: cards(c.tips),
          };
        }),
    ),
  );

  sorted(site.teamLife.items.map((c) => ({ _id: `life-${c.slug}`, _type: "lifeCategory", title: c.title, slug: slug(c.slug), text: c.text, icon: c.icon })));

  sorted([
    ...site.faqs.map((f, i) => ({
      _id: `question-advertising-${i + 1}`,
      _type: "question",
      question: f.q,
      answer: f.a,
      topic: "advertising",
      onContact: site.contactFaqs.some((c) => c.q === f.q),
    })),
    ...careersPage.faqs.flatMap((f, i) =>
      f.a ? [{ _id: `question-careers-${i + 1}`, _type: "question", question: f.q, answer: f.a, topic: "careers", onContact: false }] : [],
    ),
  ]);
}

/** The description of a picture that is used without one, taken from another place on the website. */
function altOf(name: string): string {
  const all: [string, string][] = [
    ...site.networks.flatMap((n) => [[n.image, n.imageAlt] as [string, string], ...n.gallery.map(([i, a]) => [i, a] as [string, string])]),
    ...site.gallery.map((g) => [g.image, g.alt] as [string, string]),
    ...site.installations.map((g) => [g.image, g.alt] as [string, string]),
  ];
  const alt = all.find(([image]) => image === name)?.[1];
  if (!alt) throw new Error(`No description for the picture ${name}`);
  return alt;
}

async function run() {
  await collect();
  const ids = new Set(docs.map((d) => d._id));
  if (ids.size !== docs.length) throw new Error("Two entries have the same ID");

  const count: Record<string, number> = {};
  for (const d of docs) count[d._type] = (count[d._type] ?? 0) + 1;
  console.table(count);
  console.log(`${docs.length} entries, ${uploads.size} pictures`);
  if (!write) return console.log("Nothing was written. Add -- --write to put this into the CMS.");

  const existing = new Set(await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: [...ids] }));
  let transaction = client.transaction();
  for (const d of docs) transaction = transaction.createIfNotExists(d);
  await transaction.commit();
  console.log(`Created ${docs.length - existing.size}, left ${existing.size} as they were.`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
