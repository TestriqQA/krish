# Krish Outdoor Media website

The website of Krish Outdoor Media, the outdoor and transit advertising division of Krish Intratrade Pvt. Ltd. It is not launched yet.

For the project's history, decisions and what is left to do, see [PROJECT-NOTES.md](PROJECT-NOTES.md). To continue the work on another computer, start with [HANDOFF.md](HANDOFF.md).

| Page             | What it is                           |
| ---------------- | ------------------------------------ |
| `/`              | Homepage                             |
| `/about/`        | The company and its divisions        |
| `/team/`         | Leadership, team and life at Krish   |
| `/careers/`      | Openings, staff stories, application |
| `/case-studies/` | All case studies, each with a page   |
| `/life/<slug>/`  | One page per part of "Life at Krish" |
| `/contact/`      | Offices, map links and enquiry form  |

The design is the second of three that the client saw ("Concept 2, Momentum", chosen on 18 December 2026). That is why its components are in a folder called `c2`. The other two were removed on 30 December 2026; they are in the Git history up to commit `c7f25cb`.

Stack: Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, TypeScript.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Publish it

The website is on the client's Hostinger plan (plain web hosting, no Node.js). [.github/workflows/publish.yml](.github/workflows/publish.yml) builds it on GitHub and uploads it by encrypted FTP (`scripts/upload.mjs`):

- after every push to `main`,
- after every publish in the CMS, once Sanity is allowed to start it (see below); the website changes in about a minute,
- as a backup it looks for changes in the CMS during the day, but GitHub starts these checks late or not at all, so do not count on them,
- by hand: on GitHub, **Actions > Publish website > Run workflow**. Tick "Send all files again" if files were changed or deleted on the server.

Only changed files are sent, and only files from the last upload are ever deleted. If the build or the CMS fails, the website that is online stays as it is.

Settings on GitHub, under **Settings > Secrets and variables > Actions**:

| Name           | Kind     | Value                                                                         |
| -------------- | -------- | ----------------------------------------------------------------------------- |
| `FTP_HOST`     | Secret   | The FTP host from Hostinger (Files > FTP Accounts)                            |
| `FTP_USER`     | Secret   | The FTP user name                                                             |
| `FTP_PASSWORD` | Secret   | The FTP password                                                              |
| `SITE_URL`     | Variable | The address of the website, for example `https://www.example.com`             |
| `FTP_FOLDER`   | Variable | Only if the FTP account does not start in the website's folder: `public_html` |

**Sanity starts it** with the webhook "Update website" (sanity.io/manage > the project > API > Webhooks):

| Field        | Value                                                                                   |
| ------------ | --------------------------------------------------------------------------------------- |
| URL          | `https://api.github.com/repos/TestriqQA/krish/actions/workflows/publish.yml/dispatches` |
| Trigger on   | Create, Update, Delete                                                                  |
| Projection   | `{"ref": "main"}`                                                                       |
| HTTP method  | POST                                                                                    |
| HTTP headers | `Authorization`: `Bearer ` and the token; `Accept`: `application/vnd.github+json`       |

The token is a fine-grained GitHub token with **Actions: Read and write** for this repository only. A member of the organisation has to make it, because GitHub does not give such tokens to outside collaborators. When it expires, make a new one and put it into the webhook. Never write it down in this repository.

GitHub stops the backup check after 60 days without any change in the repository. Switch it on again under **Actions**.

`public/.htaccess` tells the web server to show our own 404 page and to let browsers ask for the pages again on every visit.

### By hand, or on another server

```bash
npm run build      # writes plain HTML / CSS / JS to ./out
```

Upload the **contents of `out/`** to the web root of any server (Apache, Nginx, cPanel, S3…). No Node.js is needed on the server.

Hosting in a sub-folder (for example `https://example.com/krish/`)? Build with a base path:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/krish'; npm run build; $env:NEXT_PUBLIC_BASE_PATH = $null
```

```bash
NEXT_PUBLIC_BASE_PATH=/krish npm run build   # in Git Bash add MSYS_NO_PATHCONV=1 in front
```

The build is hidden from search engines (`noindex` on every page plus `robots.txt`). Add password protection on the server if the link should stay private.

## Where things are

| Path                       | Contents                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/content/site.ts`      | **All copy and data** (networks, formats, FAQs, offices). Shapes mirror the planned Sanity schemas    |
| `src/app/`                 | One folder per page; `layout.tsx` sets the font, the theme and the page titles                        |
| `src/components/c2/`       | The header, the homepage sections (`sections.tsx`) and the inner pages (`pages.tsx`)                  |
| `src/components/shared/`   | Quote dialog and form, coverage map, icons, images, mobile action bar, navigation                     |
| `src/app/globals.css`      | Brand colour scales, motion rules and the theme                                                       |
| `scripts/build-assets.mjs` | Builds the logo SVG and image crops from the client's files in `docs/` (`npm run assets`)             |
| `scripts/build-photos.mjs` | Downloads and crops the real MSRTC bus-stand photos from the client's Drive folder (`npm run photos`) |
| `docs/`                    | Client source material, including the confidential rate card, and the full project notes              |

The `docs/` folder is not part of the website: nothing in it is published by the build. It holds confidential client material, so keep this repository private. The files are only needed to re-run `npm run assets`.

## Content rules the website follows

- **No rates anywhere.** Prices exist only in the client's rate card; every path on the site leads to "Request a quotation".
- Every number shown is an inventory fact from the client's deck, rate card or installation records (829 boards, 960 screens, 77 stations, 420+ bus stands in 35 districts, and so on).
- Left out until the client confirms them: audience and footfall figures, client names, testimonials, "exclusive rights" wording, and transport-authority logos.
- The logo is used exactly as supplied; on dark backgrounds it sits on a white plate.

## What is still missing

The website shows nothing invented (since 31 December 2026). Leadership and team, and the case studies, say "Coming soon" until the CMS has them (a case study also needs "Show on the website" switched on). Every other part without real content is left out and appears by itself once the CMS has an entry for it: testimonials, employee stories, job openings, sections of Life at Krish, social media icons, the link to the corporate website. Levels, benefits and hiring steps appear when "confirmed" is switched on for the Careers page.

- **MSRTC images are real**: photos of Krish boards installed at bus stands, from the client's "Fabric Installation" Drive folder (`npm run photos`, list in `scripts/build-photos.mjs`). The boards still carry Krish's own "advertise here" artwork; swap in photos with brand campaigns when they exist.
- **Other networks' images** (railway, N.M.M.T., Nagpur Metro) are still crops from the client's deck and rate card ("representative visuals"). Replace the files in `public/images/` with real photography, keeping the same file names.
- **The coverage map** is illustrative: cities are placed by real coordinates, the state outline is simplified.
- **A page for every media format** is not built yet. The media sections have one page each, and the catalogue has one address per network. "Media" is hidden in the menu since 31 December 2026: set `SHOW_MEDIA_MENU` in `src/content/site.ts` to `true` to bring it back.

## The forms

The enquiry form and the job application form send an e-mail through `public/api/send.php`, a small PHP file on the web server (with [PHPMailer](https://github.com/PHPMailer/PHPMailer) next to it).

- **Who gets the mail** is set in the CMS under Company details: one address for enquiries, one for job applications. While the second one is empty, the job form says that it cannot send.
- **The mail goes out** through the Gmail mailbox for enquiries, with an app password. It is only in the file `mail-password.txt` on the web server, in the folder above `public_html`. For a new password, change that file; never put it into this repository or the CMS.
- **Against spam:** only our own pages can use it, there is a hidden field that only programs fill in, and at most 5 messages in ten minutes from one visitor.
- **When a message cannot be sent**, the visitor is told so and gets other ways to reach the company. The reason is in the error log of the web server.
- **What the fields accept** (names, e-mail addresses, phone numbers, lengths) is in `src/lib/formRules.ts`. `send.php` checks the same rules again, so change both together.
- `npm run dev` cannot run PHP, so there a form always answers that it could not be sent.

## Before the launch

1. Get the client's real content into the CMS.
2. Build the pages for the media formats, the campaign gallery, news, the privacy policy and the terms.
3. Copy the enquiries to a Google Sheet, and add analytics.
4. Add a sitemap, then remove `robots` in `src/app/layout.tsx` and the block in `public/robots.txt`.

## Notes for developers

- Links between pages are plain `<a>` tags on purpose: the static export's prefetch files do not resolve on a plain static host, and full page loads keep every host happy.
- `npm run lint` and `npm run format` are set up (ESLint, Prettier at 160 columns).
