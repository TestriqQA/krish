# Krish Outdoor Media website: project notes

A record of what was researched, discussed, decided and built for the new Krish Outdoor Media website, up to 18 December 2026. The [README](https://github.com/TestriqQA/krish/blob/main/README.md) explains how to run and deploy the code; this file explains how the project got here and what is left.

## 1. At a glance

|                    |                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| Client             | Krish Intratrade Pvt. Ltd. (KIPL), advertising division: Krish Outdoor Media                        |
| Deliverable so far | Three design concepts as working, coded pages (13 pages in total)                                   |
| Live demo          | <https://krish.cinuteinfomedia.com/>                                                                |
| Code               | <https://github.com/TestriqQA/krish>, branch `main`                                                 |
| Stack              | Next.js 16.5.1 (static export), React 19.3.1, Tailwind CSS 4, TypeScript; Sanity planned as the CMS |
| Status             | Waiting for the client to choose one concept                                                        |

## 2. Timeline

| Date   | What was asked                                                                                                           | What was done                                                                                                   |
| ------ | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| 8 Dec  | Study the client's documents, analyse them, then ask questions                                                           | Read the questionnaire, logo, 13-slide deck and 8-page rate card; wrote an analysis and 18 questions            |
| 8 Dec  | Use Next.js with headless Sanity, defaults for everything else, and build three coded designs                            | Built Concepts 1, 2 and 3 and an overview page                                                                  |
| 8 Dec  | Push the code to GitHub                                                                                                  | First commit, `a110934`. The client's documents were left out                                                   |
| 8 Dec  | Check the demo on the subdomain                                                                                          | All pages, assets and click-through checks passed                                                               |
| 8 Dec  | Home page with three buttons only; remove the concept switcher; separate About, Team and Contact pages for every concept | Done in `82bf2c6`: nine new pages and new navigation                                                            |
| 8 Dec  | Push and check the demo                                                                                                  | Vercel blocked the deployment (see section 7)                                                                   |
| 9 Dec  | Use real photographs                                                                                                     | `9bfe7b5`: 16 real photos of boards installed at MSRTC bus stands, in all three concepts. Deployed successfully |
| 18 Dec | Put everything in one file                                                                                               | This document                                                                                                   |

## 3. What the client sells

| Network                      | Available now                                                           | Scale                                                                      |
| ---------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| MSRTC (state buses)          | Bus-stand boards, digital LED hoardings, bus grab handles               | 420+ bus stands in 35 districts                                            |
| Central Railway              | Non-AC local train wrap; AC local exterior and interior                 | 5 non-AC trains and 1 AC train; about 121 km                               |
| Western Railway              | Non-AC local train wrap; screens inside trains; ticket-counter displays | 15 wrap trains; 960 screens (20 trains × 48); 77 stations, Mumbai to Surat |
| N.M.M.T. (Navi Mumbai buses) | Full exterior wrap; interior branding                                   | 150 buses                                                                  |
| Nagpur Metro                 | Illuminated platform and concourse boards                               | 829 boards in 36 stations                                                  |

The site lists 12 formats as available. Six more are marked "Coming soon", all MSRTC: traditional hoardings, glow signs, full bus wrap, electronic media, audio/visual announcements and in-bus LED displays.

## 4. Decisions

| Topic                   | Decision                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| Technology              | Next.js with headless Sanity. Payload CMS was the original suggestion; Sanity was chosen |
| First deliverable       | Three coded concepts instead of Figma designs                                            |
| Site focus              | One site led by Krish Outdoor Media, with KIPL's background as proof of trust            |
| Other divisions         | One "Business divisions" overview, no project details                                    |
| Prices                  | Never shown. Every path leads to "Request a quotation"                                   |
| Other specifications    | Public: sizes, minimum booking, spot length, unit counts                                 |
| Transport authorities   | Named in text, no logos                                                                  |
| Formats not on sale yet | Shown as "Coming soon"                                                                   |
| WhatsApp                | A simple click-to-chat link on the booking number                                        |
| Language                | English first, with Marathi possible later                                               |
| Enquiries (planned)     | Google Sheet plus email                                                                  |
| Home page of the demo   | Logo and three buttons only, no concept switcher inside the concepts                     |

## 5. The three concepts

|                   | 1 · Prestige                                              | 2 · Momentum                                                                            | 3 · Navigator                                                                                        |
| ----------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Idea              | Light, editorial, corporate                               | Dark, bold, high-impact                                                                 | The homepage works as a media planner                                                                |
| Fits best if      | Looking established and premium matters most              | The site should carry the energy of the sales deck                                      | Enquiries are the priority and buyers should shortlist media themselves                              |
| Signature feature | Network index: pick a network, read its story and formats | Availability board in the style of a station departure board; panels that open on hover | Filters, catalogue with specs, placement drawings, and a media plan that carries into the quote form |
| Typefaces         | Instrument Serif, Instrument Sans                         | Anek Latin (a matching Devanagari exists for Marathi)                                   | Geist, Geist Mono                                                                                    |

**Shared by all three**

- Brand colours sampled from the client's artwork: purple `#693391`, gold `#FFC905`, grey `#6D6E71`. The deck's red, blue, green and orange coding was dropped to keep the pages from looking too colourful.
- The logo exactly as supplied, on a white plate where the background is dark.
- A quote form, and a fixed quote / WhatsApp / call bar on phones.
- Light motion that switches off for visitors who ask for reduced motion.
- Homepage, About, Team and Contact pages in each concept's own style.

## 6. Technical notes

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

## 7. Deployment

- The demo runs on Vercel and deploys from `main`.
- On 8 December Vercel blocked the deployment of `82bf2c6`. The likely cause is that the commit's author was not a member of the Vercel team; this was not confirmed. The next commit, on 9 December, deployed normally and brought the blocked changes live with it.
- If the demo looks out of date after a push, check the Vercel status on the latest commit in GitHub first.

## 8. What is left

**Needed from the client**

- The chosen concept.
- Real photos for railway, N.M.M.T. and Nagpur Metro media.
- Names, designations and photos for the Team page. The four roles shown now are placeholders.
- Audience figures with sources, station and depot lists for the map, and any client names or testimonials that may be published.
- Social media links and the inbox that should receive enquiries.

**Build steps once a concept is chosen**

1. Remove the other two concepts and put the chosen homepage at `/`.
2. Build the network and format pages, the campaign gallery and news.
3. Connect Sanity, with no price fields in the schema.
4. Connect the enquiry form with spam protection, and add analytics and enquiry tracking.
5. Add the privacy policy and terms, and review the form's consent text against India's data protection law (DPDP Act).
6. Test in other browsers and on real phones, check accessibility and speed, then allow search engines and launch.
