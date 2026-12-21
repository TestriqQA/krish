# Handoff: Krish Outdoor Media website

For a new Claude Code session, or a developer, picking this project up on another computer. Written on 18 December 2026.

## Start here

1. Read these before doing anything: this file, [PROJECT-NOTES.md](PROJECT-NOTES.md) (history, decisions, what is left), [README.md](README.md) (running and deploying) and [AGENTS.md](AGENTS.md) (rules for this Next.js version).
2. Read `docs/PROJECT-NOTES-FULL.md` too. It is the confidential version, with the client's brief, the problems found in their material and the status of every open question. The client's own files are in the same folder.
3. Check what has changed since this was written: `git log --oneline -10`, `git status`, and the live demo.
4. Then tell the user in a few lines where the project stands and ask what they want next. Do not start building until they say so.

## Where the project stands

- We are building a website for **Krish Outdoor Media**, the outdoor and transit advertising division of Krish Intratrade Pvt. Ltd. The user is the developer; Krish is their client.
- **Done:** three design concepts as working pages, each with a homepage and About, Team and Contact pages. Concept 2 has three more kinds of page: Careers, Case studies and one page per case study.
- **Chosen:** the client approved **Concept 2 (Momentum)** on 18 December 2026. Build on Concept 2 only. Their feedback and its status are in section 2 of [PROJECT-NOTES.md](PROJECT-NOTES.md).
- **Being refined:** Concept 2 now also has Careers and Case studies pages, testimonials and team activities. Anything marked "Placeholder" waits for client content.
- **Not built yet:** Sanity CMS, sending the enquiry form, network and format pages, campaign gallery, news, analytics, privacy policy.
- **Live demo:** <https://krish.cinuteinfomedia.com/>, hosted on Vercel and deployed from `main`.

| Page          | Concept                               |
| ------------- | ------------------------------------- |
| `/`           | Logo and three buttons only           |
| `/concept-1/` | Prestige: light, editorial, corporate |
| `/concept-2/` | Momentum: dark, bold, high-impact     |
| `/concept-3/` | Navigator: interactive media planner  |

Each concept also has `about/`, `team/` and `contact/`. Concept 2 also has `careers/`, `case-studies/` and `case-studies/<slug>/`.

## Setting up a new computer

1. Install Git and Node.js 20.9 or newer (built and tested with 22.14).
2. Clone and run:

   ```bash
   git clone https://github.com/TestriqQA/krish.git
   cd krish
   npm install
   npm run dev
   ```

   The site opens at <http://localhost:3000>.

3. The `docs/` folder comes with the clone: the client's rate card, questionnaire, deck and logo, and the full project notes. Nothing in it is published on the website.
4. Sign in to GitHub, and commit with the same GitHub account as before. Vercel has blocked a deployment once, probably because it did not recognise the commit's author.

Claude's memory from the old computer does not move across. Everything it held that matters is in these files.

## Rules to follow

**The client's rules**

- Never show a price or rate anywhere, and keep price fields out of the CMS. Every path leads to "Request a quotation".
- Do not change the logo or its colours. On dark backgrounds it sits on a white plate.
- Keep it premium and uncluttered: no stock photos, needless animation or pop-ups.

**Content rules**

- Do not invent facts, names, client logos, testimonials or audience figures. Use only what the client has supplied, and mark anything else as a placeholder.
- Name transport authorities in text only, without their logos.

**Working rules**

- The user often writes in Hinglish. Reply in simple Hinglish when they do, and keep it short and clear. Code and project files stay in English.
- Commit and push only when the user asks.
- `docs/` holds confidential client material. The user made the repository private on 18 December 2026; it must stay private.
- Never copy rates or private contact details from `docs/` into the website.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. This version differs from older ones.

## Where to change things

| To change                                               | Edit                                                                                                                                                                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Any text, number, format, FAQ or office address         | `src/content/site.ts`                                                                                                                                                                                               |
| The MSRTC bus-stand and district counts                 | `msrtcReach` in `src/content/site.ts`                                                                                                                                                                               |
| Menu items                                              | `navFor` in `src/content/site.ts`                                                                                                                                                                                   |
| Team page roles, Concepts 1 and 3                       | `teamPage` in `src/content/site.ts`                                                                                                                                                                                 |
| Concept 2 leaders and team members (placeholders)       | `leadership` and `teamMembers` in `src/content/site.ts`; cards in `src/components/c2/people.tsx`                                                                                                                    |
| Animated campaign ring on Concept 2 Team page           | `src/components/c2/CampaignOrbit.tsx`; its movement and the card hover effects are at the end of `src/app/globals.css`                                                                                              |
| Text sizes in Concept 2                                 | the `--text-*` tokens in `src/app/globals.css`, used as `text-note`, `text-copy`, `text-lead`, `text-title-s`, `text-title`, `text-h3`, `text-h2`, `text-h1`, `text-hero` and `text-stat`. Do not add one-off sizes |
| Sample people, testimonials and staff stories           | **`showSamples` in `src/content/site.ts` must be `false` before launch**; portraits in `src/components/c2/Avatar.tsx`                                                                                               |
| Homepage banner slides                                  | `heroSlides` in `src/content/site.ts`; `src/components/c2/HeroSlider.tsx`                                                                                                                                           |
| Network panels and media catalogue                      | `networks` and `formats` in `src/content/site.ts`; `src/components/c2/Networks.tsx`                                                                                                                                 |
| Placement guide                                         | drawings and texts in `src/components/shared/PlacementScenes.tsx` (used by Concepts 2 and 3); `src/components/c2/PlacementGuide.tsx`                                                                                |
| Life at Krish                                           | drawings in `src/components/c2/LifeArt.tsx` until there is content; `teamLife.items[].events` in `src/content/site.ts`: heading, date, text, photographs and videos; pages in `LifePage.tsx`, viewer in `life.tsx`  |
| Case studies, testimonials, team activities             | `cases`, `testimonials` and `teamLife` in `src/content/site.ts`; sections in `src/components/c2/stories.tsx`, pages in `morePages.tsx`                                                                              |
| Careers page                                            | `jobs`, `employeeStories` and `careersPage` in `src/content/site.ts`; page in `src/components/c2/CareersPage.tsx`; moving wall, openings and form in `careers.tsx`                                                  |
| The three-button home page                              | `src/app/page.tsx`                                                                                                                                                                                                  |
| A concept's homepage sections                           | `src/components/c1`, `c2` or `c3`, file `sections.tsx`                                                                                                                                                              |
| A concept's About, Team and Contact pages               | the same folder, file `pages.tsx`                                                                                                                                                                                   |
| A concept's header                                      | the same folder, file `Header.tsx`                                                                                                                                                                                  |
| Concept 3's planner, catalogue, drawings and media plan | `HeroPlanner.tsx`, `Catalogue.tsx`, `Placement.tsx`, `PlanFlow.tsx`, `Planner.tsx` in `src/components/c3`                                                                                                           |
| The quote form, including where it will send            | `src/components/shared/Quote.tsx`                                                                                                                                                                                   |
| The coverage map                                        | `src/components/shared/MaharashtraMap.tsx`; towns are in `site.ts`                                                                                                                                                  |
| Colours and each concept's theme                        | `src/app/globals.css` (`.theme-c1`, `.theme-c2`, `.theme-c3`)                                                                                                                                                       |
| Fonts                                                   | each concept's `src/app/concept-N/layout.tsx`                                                                                                                                                                       |
| Real MSRTC photos                                       | `scripts/build-photos.mjs`, then `npm run photos`                                                                                                                                                                   |
| Logo and other images                                   | `scripts/build-assets.mjs`, then `npm run assets` (needs `docs/`)                                                                                                                                                   |

## Things that will trip you up

- **Links:** use plain `<a>` tags with `pageHref()` or `asset()` from `src/lib/site.ts`, not `next/link`. The static export's prefetch files return 404 on plain hosts.
- **Static export:** `output: "export"` is on, so server features such as API routes that read the request, redirects and image optimisation are not available. Sending the enquiry form needs an outside service, or a move to a Node host.
- **Concept 2's typeface is very wide.** Long words such as "COLLABORATION" push the page past the edge of a phone. Check at 360 px after changing a heading.
- **Screen-reader-only text inside a sideways-scrolling box** widens the whole page unless the box is `position: relative`.
- **Sub-folder builds on Windows:** set `NEXT_PUBLIC_BASE_PATH` in PowerShell. Git Bash rewrites a value that starts with `/`.
- **Generated files:** do not edit `src/content/images.gen.ts` or `photos.gen.ts` by hand.

## Before saying something is finished

1. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`.
2. Look at the changed pages at 360, 768 and 1440 px, and check that nothing scrolls sideways.
3. Try the quote form, the filters, the media plan and the phone menu if the change could affect them.
4. After a push, check the Vercel status on the commit in GitHub. If it says "blocked", the demo still shows the old version: redeploy that commit from Vercel as the project owner.

The browser test scripts used earlier were temporary and are not in the repository. They drove the installed Chrome in headless mode. If you write new ones, use real device emulation for phone widths, because a narrow browser window alone does not give a true phone layout.

## What comes next

The full list is in section 8 of [PROJECT-NOTES.md](PROJECT-NOTES.md). In short: settle the open points with the client and get their missing material, remove the other two concepts, build the remaining pages, connect Sanity and the enquiry form, then test and launch.

When something important changes, update this file and `PROJECT-NOTES.md`, so the next handoff starts from the truth.
