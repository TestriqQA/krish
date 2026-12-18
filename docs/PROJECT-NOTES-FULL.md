# Krish Outdoor Media website: project notes

A record of what was researched, discussed, decided and built for the new Krish Outdoor Media website, up to 18 December 2026. The [README](https://github.com/TestriqQA/krish/blob/main/README.md) explains how to run and deploy the code; this file explains how the project got here and what is left.

<!-- private -->

> **Confidential version.** This copy includes the client's brief, the problems found in their material and the open questions. It is in `docs/` in the repository. The shorter version without confidential details is `PROJECT-NOTES.md`.

<!-- /private -->

## 1. At a glance

| | |
| --- | --- |
| Client | Krish Intratrade Pvt. Ltd. (KIPL), advertising division: Krish Outdoor Media |
| Deliverable so far | Three design concepts as working, coded pages (13 pages in total) |
| Live demo | <https://krish.cinuteinfomedia.com/> |
| Code | <https://github.com/TestriqQA/krish>, branch `main` |
| Stack | Next.js 16.5.1 (static export), React 19.3.1, Tailwind CSS 4, TypeScript; Sanity planned as the CMS |
| Status | Waiting for the client to choose one concept |

## 2. Timeline

| Date | What was asked | What was done |
| --- | --- | --- |
| 8 Dec | Study the client's documents, analyse them, then ask questions | Read the questionnaire, logo, 13-slide deck and 8-page rate card; wrote an analysis and 18 questions |
| 8 Dec | Use Next.js with headless Sanity, defaults for everything else, and build three coded designs | Built Concepts 1, 2 and 3 and an overview page |
| 8 Dec | Push the code to GitHub | First commit, `a110934`. The client's documents were left out |
| 8 Dec | Check the demo on the subdomain | All pages, assets and click-through checks passed |
| 8 Dec | Home page with three buttons only; remove the concept switcher; separate About, Team and Contact pages for every concept | Done in `82bf2c6`: nine new pages and new navigation |
| 8 Dec | Push and check the demo | Vercel blocked the deployment (see section 9) |
| 9 Dec | Use real photographs | `9bfe7b5`: 16 real photos of boards installed at MSRTC bus stands, in all three concepts. Deployed successfully |
| 18 Dec | Put everything in one file | This document |

<!-- private -->

## 3. The client's brief

From the questionnaire dated 30 October 2026.

- **Company:** incorporated on 13 April 2012, 90+ people, head office in Chhatrapati Sambhajinagar and an office at Nariman Point, Mumbai. KIPL also works in government technology, digital infrastructure and statewide operations.
- **Goal:** look credible, and bring in about 20–30 qualified business enquiries a month within six months of launch.
- **Buyers:** brands, FMCG, advertising and media-buying agencies, government and public-sector bodies, real estate, education and finance. Business-to-business only.
- **Must have:** a page for each advertising format, a campaign gallery, Get a Quote / Enquire / WhatsApp buttons throughout, a CMS their own team can use, SEO, analytics, and full handover of domain, hosting, CMS and source code.
- **Must not have:** public prices, online payment or booking, clutter, too many colours, a template look, stock photos, needless animation or pop-ups. The logo and its colours must not change.
- **References they like:** Times OOH, Laqshya Media Group, JCDecaux. These sites have not been reviewed yet; the designs come from the brief and the client's own deck.
- **Timeline and budget:** live 6–8 weeks after confirmation. They want an itemised quotation (design and development, CMS, SEO, hosting, domain, maintenance) before fixing a budget. The quotation has not been prepared yet.
- **Content:** they supply photos and brand material; we write the page text.

## 4. Problems found in the client's material

1. **The rate card is confidential.** Prices must never appear on the site. Keep price fields out of the CMS entirely, so nobody can publish one by mistake.
2. **Most pictures in the deck look AI-generated.** Signs include garbled lettering, a dummy number plate (MH 14 BT 1234) and Krish adverts on every screen. The client asked for real campaign photos. The MSRTC images have since been replaced with real ones; railway, N.M.M.T. and Nagpur Metro have not.
3. **The SBI train wrap on slide 6** is unverified. It is not used on the site. If it is a mockup it cannot be shown as past work; if it is real, SBI's permission is needed.
4. **The experience claims differ:** "over 14 years" of business (questionnaire), "10+ years" in advertising and "a new chapter in outdoor media" (deck), "a leading outdoor media company" (rate card). The site needs one consistent statement.
5. **No audience numbers.** Footfall is what customers ask about most, and no document gives it per network. The deck's "11.46 crore Maharashtrians" has no source.
6. **Rights wording.** "Exclusive" or "authorised" access, and any transport authority's logo, need the contracts or written permission behind them. The site currently says "Authorised media access" with the client's own disclaimer, so this wording needs the client's confirmation.
7. **The questionnaire's tick boxes are blank,** so some answers (domain ownership, testimonials) are unknown.
8. **No approver is named.** That is the biggest risk to a 6–8 week schedule.
9. **An older layer in the deck PDF** shows a different website address (`www.krishintratrade.com`), phone number and email, and 1,100 Nagpur Metro boards instead of 829. Ask whether the second domain is theirs, and confirm 829.
10. **"420+ bus stands in 35 districts"** was counted from the client's photo folders on 9 December. It is live on the demo and still needs the client's confirmation.

**On the enquiry target:** 20–30 enquiries a month is ambitious for a new site relying on Google search alone. The sales team will probably need to send prospects to the media pages, or the client will need a small Google or LinkedIn ad budget. Set up enquiry tracking from day one.

<!-- /private -->

## 5. What the client sells

| Network | Available now | Scale |
| --- | --- | --- |
| MSRTC (state buses) | Bus-stand boards, digital LED hoardings, bus grab handles | 420+ bus stands in 35 districts |
| Central Railway | Non-AC local train wrap; AC local exterior and interior | 5 non-AC trains and 1 AC train; about 121 km |
| Western Railway | Non-AC local train wrap; screens inside trains; ticket-counter displays | 15 wrap trains; 960 screens (20 trains × 48); 77 stations, Mumbai to Surat |
| N.M.M.T. (Navi Mumbai buses) | Full exterior wrap; interior branding | 150 buses |
| Nagpur Metro | Illuminated platform and concourse boards | 829 boards in 36 stations |

The site lists 12 formats as available. Six more are marked "Coming soon", all MSRTC: traditional hoardings, glow signs, full bus wrap, electronic media, audio/visual announcements and in-bus LED displays.

## 6. Decisions

| Topic | Decision |
| --- | --- |
| Technology | Next.js with headless Sanity. Payload CMS was the original suggestion; Sanity was chosen |
| First deliverable | Three coded concepts instead of Figma designs |
| Site focus | One site led by Krish Outdoor Media, with KIPL's background as proof of trust |
| Other divisions | One "Business divisions" overview, no project details |
| Prices | Never shown. Every path leads to "Request a quotation" |
| Other specifications | Public: sizes, minimum booking, spot length, unit counts |
| Transport authorities | Named in text, no logos |
| Formats not on sale yet | Shown as "Coming soon" |
| WhatsApp | A simple click-to-chat link on the booking number |
| Language | English first, with Marathi possible later |
| Enquiries (planned) | Google Sheet plus email |
| Home page of the demo | Logo and three buttons only, no concept switcher inside the concepts |

<!-- private -->

**Planned hosting:** the client's own cloud account in the Mumbai region, with a maintenance contract.

### The 18 discovery questions and where they stand

| # | Question | Status |
| --- | --- | --- |
| 1 | What to make first | Answered: three coded concepts |
| 2 | Technology | Answered: Next.js + Sanity |
| 3 | Figma or coded prototype | Answered: coded |
| 4 | Hosting and maintenance | Default accepted: client's cloud account, monthly maintenance |
| 5 | How much government-technology work to show | Default used: one overview. Client to confirm |
| 6 | Which formats have real photos | Partly: MSRTC bus stands received; the rest open |
| 7 | Past campaigns, client names, testimonials | Open |
| 8 | Audience numbers and years of experience | Open |
| 9 | Wording of advertising rights, authority logos | Open; names in text only for now |
| 10 | Show "coming soon" formats | Default used: yes. "Eco-Friendly Wall Media" (slide 3) is still unexplained |
| 11 | Location lists for the map | Open; the map shows towns only |
| 12 | Publish all non-price specifications | Default used: yes. Client to confirm |
| 13 | Where enquiries go and who replies | Open |
| 14 | WhatsApp number and type | Default used: booking number, click-to-chat |
| 15 | Public phone numbers and addresses | Default used: both offices, booking line, contact email |
| 16 | Languages | Default used: English first |
| 17 | Domain, registrar, email host, logo files, brand fonts | Open, except that the logo PDF is vector and was converted to SVG |
| 18 | Extra pages, who writes news | Partly: About, Team and Contact were added; careers is a short note on the Team page; news is open |

<!-- /private -->

## 7. The three concepts

| | 1 · Prestige | 2 · Momentum | 3 · Navigator |
| --- | --- | --- | --- |
| Idea | Light, editorial, corporate | Dark, bold, high-impact | The homepage works as a media planner |
| Fits best if | Looking established and premium matters most | The site should carry the energy of the sales deck | Enquiries are the priority and buyers should shortlist media themselves |
| Signature feature | Network index: pick a network, read its story and formats | Availability board in the style of a station departure board; panels that open on hover | Filters, catalogue with specs, placement drawings, and a media plan that carries into the quote form |
| Typefaces | Instrument Serif, Instrument Sans | Anek Latin (a matching Devanagari exists for Marathi) | Geist, Geist Mono |

**Shared by all three**
- Brand colours sampled from the client's artwork: purple `#693391`, gold `#FFC905`, grey `#6D6E71`. The deck's red, blue, green and orange coding was dropped to keep the pages from looking too colourful.
- The logo exactly as supplied, on a white plate where the background is dark.
- A quote form, and a fixed quote / WhatsApp / call bar on phones.
- Light motion that switches off for visitors who ask for reduced motion.
- Homepage, About, Team and Contact pages in each concept's own style.

## 8. Technical notes

- **Static export.** The site builds to plain HTML, CSS and JavaScript, so any server can host it. In Next.js 16.5 this means Cache Components and Partial Prefetching must be off.
- **Plain links between pages.** Next.js prefetch files in the export returned 404 on a plain static server, so pages link with normal `<a>` tags.
- **One content file.** All text and data sit in `src/content/site.ts`, shaped like the planned Sanity document types, so moving to the CMS should not need a redesign.
- **Logo.** Converted from the client's vector PDF to SVG by `scripts/build-assets.mjs`.
- **Images.** Railway, N.M.M.T. and Nagpur Metro images are low-resolution crops from client material, labelled as representative visuals. MSRTC bus-stand photos are real and are built by `scripts/build-photos.mjs`.
- **Search engines.** Every page has `noindex` and `robots.txt` blocks crawling. Remove both at the real launch.

### Problems found and fixed while building
- Concept 3 was wider than a phone screen, because hidden screen-reader text in a table escaped its scroll area.
- Long words in Concept 2's wide typeface pushed some pages past the screen edge.
- "Mumbai" was cut off on the phone map.
- Two Concept 3 links pointed to sections that did not exist on the page.

### Testing
- 8 December, before the last two deployments: lint, type-check and build passed; no sideways scrolling on any of the 13 pages from 360 to 1440 px.
- 18 December, on the live demo: all 389 internal links work, and the 55 click-through checks pass (quote form, filters, media plan, phone menus, inner pages).
- Tested in Chrome only. Safari, Firefox and physical phones are still to do.

## 9. Deployment

- The demo runs on Vercel and deploys from `main`.
- On 8 December Vercel blocked the deployment of `82bf2c6`. The likely cause is that the commit's author was not a member of the Vercel team; this was not confirmed. The next commit, on 9 December, deployed normally and brought the blocked changes live with it.
- If the demo looks out of date after a push, check the Vercel status on the latest commit in GitHub first.
<!-- private -->
- The repository was private when the code was first pushed and was public on 18 December, when `docs/` was added. The plan is to make it private.
<!-- /private -->

<!-- private -->

### Before anything else is published
- **The repository was public on 18 December, with the rate card and questionnaire in it.** Make it private as soon as possible. Anyone may have copied the files in the meantime.
- **The client's Google Drive folder link is in the public code,** in `scripts/build-photos.mjs`, along with file IDs. The folder is shared by link, so anyone who finds it can open it. Restrict the folder's sharing, or make the repository private again. Deleting the line alone is not enough, because it stays in the git history.
- Making the repository private may bring back the Vercel block unless the commit authors are on the Vercel team.

<!-- /private -->

## 10. What is left

**Needed from the client**
- The chosen concept.
- Real photos for railway, N.M.M.T. and Nagpur Metro media.
- Names, designations and photos for the Team page. The four roles shown now are placeholders.
<!-- private -->
- Confirmation of the 420+ bus stands and 35 districts figure.
<!-- /private -->
- Audience figures with sources, station and depot lists for the map, and any client names or testimonials that may be published.
- Social media links and the inbox that should receive enquiries.

**Build steps once a concept is chosen**
1. Remove the other two concepts and put the chosen homepage at `/`.
2. Build the network and format pages, the campaign gallery and news.
3. Connect Sanity, with no price fields in the schema.
4. Connect the enquiry form with spam protection, and add analytics and enquiry tracking.
5. Add the privacy policy and terms, and review the form's consent text against India's data protection law (DPDP Act).
6. Test in other browsers and on real phones, check accessibility and speed, then allow search engines and launch.
