/**
 * Fills src/content/cms.json with the drafts as well as what is published, so that `npm run dev` in the website
 * shows changes before anyone presses Publish. Run `npm run content` in the website afterwards to go back.
 */
import { execFileSync } from "node:child_process";
import { getCliClient } from "sanity/cli";

const { token } = getCliClient({ apiVersion: "2025-02-19" }).config();
if (!token) throw new Error("Not logged in: run npx sanity login first.");
execFileSync(process.execPath, ["../scripts/pull-content.mjs"], { stdio: "inherit", env: { ...process.env, SANITY_PREVIEW_TOKEN: token } });
