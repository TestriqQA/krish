/**
 * Puts the logo, the About picture and the moving pictures of the Careers page into the CMS, so that the team sees
 * them in the forms and can replace them. Until then the website shows its own copies of the same files.
 *
 *   npx sanity exec scripts/fill-media.ts --with-user-token            (shows what it would do)
 *   npx sanity exec scripts/fill-media.ts --with-user-token -- --write (does it)
 *
 * Run it inside the studio folder. It fills empty fields only, so it never replaces what the team has chosen.
 */
import { createReadStream, existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { getCliClient } from "sanity/cli";

const write = process.argv.includes("--write");
const client = getCliClient({ apiVersion: "2025-02-19" });

/** Uploads a file from the website's public folder. The CMS stores the same file only once. */
async function upload(path: string) {
  const file = resolve("../public", path);
  if (!existsSync(file)) throw new Error(`There is no public/${path}`);
  const id = write ? (await client.assets.upload("image", createReadStream(file), { filename: basename(file) }))._id : `dry-run-${path}`;
  return { asset: { _type: "reference", _ref: id } };
}

/** The pictures of the wall as they were before the CMS had any, with a description for the form. */
const WALL: ({ file: string; alt: string } | { value: string; label: string })[] = [
  { file: "msrtc-parel-depot", alt: "MSRTC buses at the Parel depot in Mumbai, with Krish boards along the building" },
  { value: "5", label: "transit networks" },
  { value: "90+", label: "colleagues" },
  { file: "msrtc-swargate", alt: "A large Krish advertising board at Swargate bus stand in Pune" },
  { file: "msrtc-kolhapur-waiting", alt: "A Krish advertising board above the passenger seating at Kolhapur central bus stand" },
  { value: "35+", label: "in the statewide support team" },
  { value: "2", label: "offices" },
  { file: "msrtc-nanded-bus", alt: "An MSRTC bus pulling in below a Krish board at Nanded bus stand" },
];

async function run() {
  const wanted: Record<string, Record<string, () => Promise<unknown>>> = {
    companyDetails: {
      logo: async () => ({ _type: "image", ...(await upload("brand/logo.svg")) }),
      logoMark: async () => ({ _type: "image", ...(await upload("brand/mark.svg")) }),
      tabIcon: async () => ({ _type: "image", ...(await upload("brand/icon.svg")) }),
    },
    aboutPage: {
      image: async () => ({
        _type: "image",
        ...(await upload("images/key-visual.webp")),
        alt: "Maharashtra's buses and trains connected across the state",
      }),
    },
    careersPage: {
      wall: () =>
        Promise.all(
          WALL.map(async (tile, i) =>
            "file" in tile
              ? { _key: `wall${i}`, _type: "photo", ...(await upload(`images/${tile.file}.webp`)), alt: tile.alt }
              : { _key: `wall${i}`, _type: "wallNumber", ...tile },
          ),
        ),
    },
  };

  // someone may be in the middle of editing one of these pages, so the draft is filled as well
  const ids = Object.keys(wanted).flatMap((id) => [id, `drafts.${id}`]);
  const documents = await client.fetch<Record<string, unknown>[]>("*[_id in $ids]", { ids }, { perspective: "raw" });
  for (const document of documents) {
    const id = String(document._id);
    const empty = Object.entries(wanted[id.replace("drafts.", "")]).filter(([field]) => {
      const value = document[field] as { asset?: unknown } | unknown[] | undefined;
      return Array.isArray(value) ? value.length === 0 : !value?.asset;
    });
    const values = Object.fromEntries(await Promise.all(empty.map(async ([field, make]) => [field, await make()] as const)));
    console.log(`${id}: ${empty.map(([field]) => field).join(", ") || "nothing is missing"}`);
    if (write && empty.length > 0) await client.patch(id).set(values).commit();
  }
  if (!write) console.log("Nothing was written. Add -- --write to put this into the CMS.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
