# Krish Outdoor Media — website design concepts

Three working design concepts for Krish Outdoor Media, the outdoor and transit advertising division of Krish Intratrade Pvt. Ltd.
They are coded proofs of concept for the client to review, not the final site.

For the project's history, decisions and what is left to do, see [PROJECT-NOTES.md](PROJECT-NOTES.md). To continue the work on another computer, start with [HANDOFF.md](HANDOFF.md).

| Page          | What it is                                                                             |
| ------------- | -------------------------------------------------------------------------------------- |
| `/`           | Entry page: the logo and three buttons (Concept 1, 2, 3), nothing else                 |
| `/concept-1/` | **Prestige** — light, editorial, corporate                                             |
| `/concept-2/` | **Momentum** — dark, bold, high-impact                                                 |
| `/concept-3/` | **Navigator** — an interactive media planner (filter → catalogue → media plan → quote) |

Each concept also has its own **About**, **Team** and **Contact** page, in that concept's style:
`/concept-N/about/`, `/concept-N/team/` and `/concept-N/contact/`.

The client chose **Concept 2** on 18 December 2026. It also has `/concept-2/careers/` and `/concept-2/case-studies/`.

Stack: Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, TypeScript.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Put it on a server

```bash
npm run build      # writes plain HTML / CSS / JS to ./out
```

Upload the **contents of `out/`** to the web root of any server (Apache, Nginx, cPanel, S3…). No Node.js is needed on the server.
`krish-design-concepts.zip` is the same export, ready to upload and extract.

Hosting in a sub-folder (for example `https://example.com/krish/`)? Build with a base path:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/krish'; npm run build; $env:NEXT_PUBLIC_BASE_PATH = $null
```

```bash
NEXT_PUBLIC_BASE_PATH=/krish npm run build   # in Git Bash add MSYS_NO_PATHCONV=1 in front
```

The build is hidden from search engines (`noindex` on every page plus `robots.txt`). Add password protection on the server if the link should stay private.

## Where things are

| Path                         | Contents                                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/content/site.ts`        | **All copy and data** (networks, formats, FAQs, offices). Shapes mirror the planned Sanity schemas    |
| `src/app/concept-*/`         | Each concept's homepage plus `about/`, `team/` and `contact/`; `layout.tsx` sets fonts and theme      |
| `src/components/c1, c2, c3/` | Each concept's header, homepage sections (`sections.tsx`) and inner pages (`pages.tsx`)               |
| `src/components/shared/`     | Quote dialog and form, coverage map, icons, images, mobile action bar, navigation                     |
| `src/app/globals.css`        | Brand colour scales, motion rules and the three concept themes                                        |
| `scripts/build-assets.mjs`   | Builds the logo SVG and image crops from the client's files in `docs/` (`npm run assets`)             |
| `scripts/build-photos.mjs`   | Downloads and crops the real MSRTC bus-stand photos from the client's Drive folder (`npm run photos`) |
| `docs/`                      | Client source material, including the confidential rate card, and the full project notes              |

The `docs/` folder is not part of the website: nothing in it is published by the build. It holds confidential client material, so keep this repository private. The files are only needed to re-run `npm run assets`.

## Content rules these concepts follow

- **No rates anywhere.** Prices exist only in the client's rate card; every path on the site leads to "Request a quotation".
- Every number shown is an inventory fact from the client's deck, rate card or installation records (829 boards, 960 screens, 77 stations, 420+ bus stands in 35 districts, and so on).
- Left out until the client confirms them: audience and footfall figures, client names, testimonials, "exclusive rights" wording, and transport-authority logos.
- The logo is used exactly as supplied; on dark backgrounds it sits on a white plate.

## Placeholders to replace before a real launch

- **MSRTC images are real**: photos of Krish boards installed at bus stands, from the client's "Fabric Installation" Drive folder (`npm run photos`, list in `scripts/build-photos.mjs`). The boards still carry Krish's own "advertise here" artwork; swap in photos with brand campaigns when they exist.
- **Other networks' images** (railway, N.M.M.T., Nagpur Metro) are still crops from the client's deck and rate card ("representative visuals"). Replace the files in `public/images/` with real photography, keeping the same file names.
- **The enquiry form** validates and shows the full flow but does not send. Connect it to an email service or CRM.
- **The coverage map** is illustrative: cities are placed by real coordinates, the state outline is simplified.
- **Team profiles** are placeholders ("Name to be confirmed", no photos) until the client supplies names, photographs and designations.
- **Network and format pages** are not built yet; those navigation links jump to sections of the homepage.

## After the client chooses a direction

1. Delete the two unused concepts and replace the entry page at `/` with the chosen homepage.
2. Build the inner page templates in the chosen style.
3. Add Sanity and replace `src/content/site.ts` with CMS queries (keep price fields out of the schema).
4. Connect the enquiry form, WhatsApp number and analytics, and add the privacy policy.
5. If the site moves to a Node host, re-enable Cache Components in `next.config.ts` (not supported with static export in Next 16.5).

## Notes for developers

- Links between pages are plain `<a>` tags on purpose: the static export's prefetch files do not resolve on a plain static host, and full page loads keep every host happy.
- `npm run lint` and `npm run format` are set up (ESLint, Prettier at 160 columns).
