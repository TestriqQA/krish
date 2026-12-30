# Krish Outdoor Media website: project notes

A record of what was researched, discussed, decided and built for the new Krish Outdoor Media website, up to 18 December 2026. The [README](https://github.com/TestriqQA/krish/blob/main/README.md) explains how to run and deploy the code; this file explains how the project got here and what is left.

## 1. At a glance

|                    |                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| Client             | Krish Intratrade Pvt. Ltd. (KIPL), advertising division: Krish Outdoor Media                             |
| Deliverable so far | The website with six pages in its final design, plus one page per case study and part of "Life at Krish" |
| Live demo          | <https://krish.cinuteinfomedia.com/>                                                                     |
| Code               | <https://github.com/TestriqQA/krish>, branch `main`                                                      |
| Stack              | Next.js 16.5.1 (static export), React 19.3.1, Tailwind CSS 4, TypeScript; Sanity planned as the CMS      |
| Status             | Client chose Concept 2 (Momentum) on 18 December 2026; first round of refinements in progress            |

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
| 18 Dec | Client's written feedback: Concept 2 approved by management, with refinements                                            | See "Client feedback" below                                                                                     |

### Client feedback, 18 December 2026

The client's management approved **Concept 2 (Momentum)** as the base design and asked for these refinements. Details are to be settled on a Google Meet.

| Request                                                                    | Status                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Authentic, business-specific photos                                        | Waiting for photos of railway, N.M.M.T. and Nagpur Metro media                                                                                                                                                                            |
| A stronger visual for "Five Networks. One Partner."                        | Built, then replaced on 21 December by the earlier design at the client's request                                                                                                                                                         |
| Horizontal instead of vertical navigation bar                              | To clarify. The main menu is already horizontal from 1024 px. They may mean the phone menu, or the old network panels with vertical names, which the new visual replaces                                                                  |
| Link to the Krish Intratrade corporate website under "Built on experience" | Placeholder button on the homepage and the About page. It becomes a link once `company.corporateSite` in `src/content/site.ts` is filled in. `krishintratrade.com` did not resolve on 18 December                                         |
| Employee engagement and team activities                                    | Section built on the Team page, with placeholders                                                                                                                                                                                         |
| Team photos, designations and profiles                                     | Leadership carousel and team cards built on the Team page, with placeholders; waiting for content                                                                                                                                         |
| Client testimonials                                                        | Section built on the homepage, with placeholders                                                                                                                                                                                          |
| Case studies                                                               | Homepage section, list page and story page built. One draft story (MSRTC bus stands); two empty places                                                                                                                                    |
| Careers page                                                               | Built in full: teams, openings with filters, culture, growth, benefits, hiring steps, application form and questions. Openings are samples; photos, staff stories, levels, benefits and steps are placeholders. The form is not connected |

### Client feedback, 21 December 2026 (after the Google Meet)

| Request                                                                                  | Status                                                                                                         |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Rebalance the header and logo                                                            | Built: the whole bar is white, so the logo no longer sits in a box of its own                                  |
| Hero slider with at least three slides, editable in the CMS                              | Built with three slides; the pictures are temporary. CMS not connected                                         |
| Move "What's on the board" further down                                                  | Moved below the placement guide. Our recommendation still has to be agreed with the client                     |
| Earlier network design, icons instead of vertical names, plus a catalogue like Concept 3 | Built in `Networks.tsx`                                                                                        |
| Placement guide from Concept 3                                                           | Built in `PlacementGuide.tsx`                                                                                  |
| "Life at Krish" with photographs and videos, editable in the CMS                         | Built: four categories, each with its own page and a photo and video viewer. No content yet, CMS not connected |
| Team cards that turn over (from the call)                                                | Built for the wider team                                                                                       |
| No pause buttons; pause on hover (from the call)                                         | Done on the Careers and Team pages                                                                             |
| List of content we need                                                                  | Email drafted for the team to send                                                                             |

**Placeholder pictures (21 December 2026, at Sandeep's request):** Life at Krish shows five AI-generated pictures (`src/content/sampleImages.ts`, made with a colleague's Figma credits) while `showSamples` is on, and drawings from `LifeArt.tsx` when it is off, and four invented case studies (`sampleCases`) show how campaigns will look; without samples, two empty places appear instead. The labels on the pictures were removed at the user's request; the text next to them still says that the content is to come. Team profiles, testimonials and staff stories show invented samples with drawn portraits, so the client can review the design; a line under each section says so. **Before launch set `showSamples` to `false` in `src/content/site.ts`:** every sample disappears, and real entries always replace them. Real photographs replace all of these before launch.

Said on the call: the company has not run any campaigns or events yet, so real case studies may not exist at launch. Pictures of another company's events may be used to plan the layout only, never as Krish's own.

**Shape of Concept 2 (our own change, 18 December 2026):** cut and square corners were replaced by round ones on every page: round buttons and tags, rounded cards, photographs and form fields, and gold sections as rounded panels (`GoldPanel` in `sections.tsx`). The client approved the earlier look with cut corners, so mention this when showing the next version.

**From the client's PDFs (18 December 2026):** the presentation and rate card were read again page by page. Seven photographs from the rate card replaced artificial-looking ones in the network details, and the public-project figures from slide 3 were added to the About page. The client should confirm those figures before launch. Neither PDF contains team details, testimonials or campaigns for named brands that can be used.

The client refers to a signed scope of work (SOW). It is not in this repository; check which of these items it covers.

**Homepage order (from the client, 29 December 2026):** banner, numbers, media network with the media catalogue, placement guide, what is available now, coverage, commuter journey, how it works, why Krish, the company, case studies, testimonials, questions, start a campaign. "Seen in transit" (photo strip) and the row of network names under the banner were removed on 30 December. The bus stand photos in the CMS now appear only on the MSRTC case study.

**Careers page (30 December 2026):** "A day at Krish" and the office boxes below it were removed at the client's request. Its fields are hidden in the CMS, not deleted. "Why Krish" was removed from the About page the same day, because it repeated the homepage's cards.

**CMS forms (30 December 2026):** the Studio shows only what Concept 2 uses. Fields that only the removed Concepts 1 and 3 read (a network's full name, heading and extra pictures, a format's placement and regions, and so on) are marked `unused()` in `studio/schemas`: hidden, not deleted. A network has one picture, the one on the homepage.

**One website instead of three concepts (30 December 2026):** Concept 2 moved from `/concept-2/` to `/`, the entry page with three buttons and Concepts 1 and 3 were removed, and the page titles no longer name a concept. The old code is in the Git history up to commit `c7f25cb`. Links to `/concept-2/…` do not work in this version.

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
| Home page of the demo   | Logo and three buttons only, until the concepts were removed on 30 December 2026         |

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

- Until 29 December 2026 the demo ran on Vercel. The company then disconnected Vercel from its GitHub organisation, so the old demo stays as it was on that day.
- Since 30 December 2026 the website is on the client's own Hostinger plan ("Single": plain web hosting, FTP but no SSH), on a test address for now. GitHub Actions builds and uploads it; see "Publish it" in the [README](README.md).
- The CMS could also start the upload at once instead of within 15 minutes: a Sanity webhook that calls GitHub's "create a workflow dispatch event" for `publish.yml` with the body `{"ref": "main"}`. That needs a GitHub token limited to this repository, and only a member of the organisation can make one; outside collaborators cannot.
- Before the final domain is connected: `showSamples` off, the search engine block in `layout.tsx` and `public/robots.txt` removed, then `SITE_URL` changed to the new address.

## 8. What is left

**Needed from the client**

- The corporate website address, and which inbox should receive job applications.
- Testimonials, case study details, event photos and job openings, with permission to publish names.
- Real photos for railway, N.M.M.T. and Nagpur Metro media.
- Names, designations and photos for the Team page. All roles shown now are placeholders, including the Chief Executive Officer card in Concept 2.
- Audience figures with sources, station and depot lists for the map, and any client names or testimonials that may be published.
- Social media links and the inbox that should receive enquiries.

**Build steps**

1. Done on 30 December 2026: the other two concepts removed, the chosen homepage at `/`.
2. Build the network and format pages, the campaign gallery and news.
3. Connect Sanity, with no price fields in the schema.
4. Connect the enquiry form with spam protection, and add analytics and enquiry tracking.
5. Add the privacy policy and terms, and review the form's consent text against India's data protection law (DPDP Act).
6. Test in other browsers and on real phones, check accessibility and speed, then allow search engines and launch.

## CMS (Sanity)

- The CMS lives in `studio/`, a project of its own with its own `package.json`. The website's build does not include it; the website's TypeScript and ESLint skip it.
- Sanity project `j55ydkls`, dataset `production`. The dataset is public: anyone can read what is published, so no rates, CVs or private contact details, and no fields for them.
- Run it with `npm install` and `npm run dev` inside `studio/`, then open http://localhost:3333. Check the forms with `npm run check`.
- The team uses it at https://krish-outdoor-media.sanity.studio. After changing a form, publish it with `npm run deploy` inside `studio/` (needs `npx sanity login`).
- Forms: `schemas/pages.ts` (one form per page) and `schemas/collections.ts` (lists). The menu is in `structure.ts`.
- How the website reads it: `scripts/pull-content.mjs` runs before every `npm run dev` and `npm run build` and writes everything published to `src/content/cms.json`. `src/content/cms.ts` brings it into the shapes the pages use, and `site.ts` uses it instead of its own text. A list or page that is empty in the CMS keeps the text from `site.ts`.
- If Sanity cannot be reached, the build on GitHub stops and the website that is online stays as it is. On a developer's computer the last `cms.json` is used.
- Pictures from the CMS come from Sanity's image server, in several sizes, with the crop and focus point set in the form.
- Sample people, testimonials, stories and jobs disappear by themselves as soon as the CMS has a real one of their kind; the sample case studies leave when there is a second real one.
- To see drafts on your own computer before publishing: `npm run preview:drafts` inside `studio/`, then `npm run content` in the website to go back. Never commit `cms.json` from a drafts run.
- Hero slides can have a second, upright picture for phones (1080 × 1350).
- The second button of a hero slide can open the media catalogue on one network: #formats-msrtc, #formats-railway (both railways), #formats-nmmt, #formats-nagpur-metro. These addresses also work in e-mails and on other pages.
- The width of the content on every page is one value, --page in globals.css. Use .wrap or var(--page) in new sections.
- `studio/scripts/seed.ts` copied the starting texts into the CMS. It creates only what is missing and never overwrites.
- Every photograph, the logo, the browser tab icon and the moving wall on the careers page can be changed in the CMS. Until a field is filled, the website shows the file from `public/`.
- Videos: a hero slide can have a silent video (MP4, up to 15 MB; tablets and computers only, phones keep the picture). Events take a YouTube link or an uploaded video (up to 60 MB).
- "Website design" in the CMS sets three colours, headings, text size, corners and extra CSS. `src/content/theme.ts` works out all other shades and puts the result after `globals.css`; an empty form changes nothing. Use the colour names (`bg-card`, `text-gold-400`) in new code, never a fixed colour, and keep the list in `theme.ts` the same as the one in `globals.css`.
- The form refuses colours on which the text could not be read, and CSS with a missing bracket. Other mistakes in the extra CSS can still break the page: empty the field and publish.
- `studio/scripts/fill-media.ts` puts today's logo and pictures into the empty fields, so that the team sees them. It writes only with `-- --write`.
- **Icons (30 December 2026):** the icons of the networks, the placement guide, "Why Krish", the Team page (animation and teams), the careers page (benefits, hiring steps) and Life at Krish can be chosen from a list of 47 or uploaded as SVG. An empty field keeps the usual icon. The website uses only the shape of an uploaded drawing and sets its colour, size and line thickness (`src/components/shared/ownIcon.ts`); the Studio refuses files with a background, several colours, photographs or letters, and warns about filled shapes (`studio/components/checkIcon.ts`). A new icon for the list goes into `Icon.tsx` first, then into `studio/schemas/icons.ts`. Publish the website before the Studio when the list grows. Icons on buttons, contact details and social links stay in the code.
- Not in the CMS: section headings, the fonts, the icons on buttons and the drawings (placement guide, commuter journey, map). They are part of the design and stay in the code for now.
