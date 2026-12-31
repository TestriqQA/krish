/**
 * Puts the finished website (the folder `out`, made by `npm run build`) on the web server by FTP.
 * It runs by itself in .github/workflows/publish.yml, after every push to main and after changes in the CMS.
 *
 * - The connection is always encrypted; a server that cannot do that is refused.
 * - Only files that differ from the last upload are sent. The list of that upload is kept on the server, in published.json.
 * - Only files from that list are ever deleted, so anything else on the server is left alone.
 * - New pictures and scripts go first and the pages after them, so no visitor gets a page whose files are still missing.
 * - After a failure, simply run it again: published.json is written last.
 *
 * Settings: FTP_HOST, FTP_USER and FTP_PASSWORD (GitHub secrets). Optional:
 *   FTP_FOLDER       the folder of the website, seen from where the FTP account starts
 *   FTP_CERTIFICATE  the name in the certificate of the server, when FTP_HOST is an IP address
 *   SITE_URL         to check the result
 *   VERSION          kept in published.json
 *   EVERYTHING=true  send all files again and clear away files of old builds
 */
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join, posix, relative } from "node:path";
import { Readable, Writable } from "node:stream";
import { checkServerIdentity } from "node:tls";
import { fileURLToPath } from "node:url";
import { Client, FTPError } from "basic-ftp";

const OUT = fileURLToPath(new URL("../out", import.meta.url));
const LIST = "published.json";
const CONNECTIONS = 5;
const TRIES = 4;

const { FTP_HOST, FTP_USER, FTP_PASSWORD, FTP_FOLDER = "", FTP_PORT = "21", FTP_CERTIFICATE, SITE_URL, VERSION = "", EVERYTHING } = process.env;
if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) throw new Error("FTP_HOST, FTP_USER and FTP_PASSWORD are needed");

const isPage = (file) => file.endsWith(".html");
/** Next.js writes these next to every page for next/link, which this website does not use (see HANDOFF.md). */
const isUnused = (file) => /(^|\/)(__next\.|index\.txt$)/.test(file);
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

// With an IP address as FTP_HOST, the certificate of the server has to be for the name in FTP_CERTIFICATE instead.
const secureOptions = FTP_CERTIFICATE ? { checkServerIdentity: (_, certificate) => checkServerIdentity(FTP_CERTIFICATE, certificate) } : undefined;

// only the reason in the log, not the whole connection
process.on("uncaughtException", (error) => {
  console.error(`Not published: ${error.message}`);
  process.exit(1);
});

async function connect() {
  const client = new Client(60_000);
  try {
    await client.access({ host: FTP_HOST, port: Number(FTP_PORT), user: FTP_USER, password: FTP_PASSWORD, secure: true, secureOptions });
    if (FTP_FOLDER) await client.cd(FTP_FOLDER);
    return client;
  } catch (error) {
    client.close();
    throw error;
  }
}

/** Connections that are open and free, kept for the next step. */
const free = [];
let loggedIn = false;

/** Does one job after another on a few connections. A job that fails gets a new connection and another try. */
async function work(jobs, run) {
  const queue = [...jobs];
  const worker = async (_, number) => {
    let client = free.pop();
    if (!client && number > 0) {
      // more connections only make it faster, so a server that allows fewer of them is fine
      client = await connect().catch(() => undefined);
      if (!client) return;
    }
    for (let job = queue.shift(); job !== undefined; job = queue.shift()) {
      for (let attempt = 1; ; attempt++) {
        try {
          client ??= await connect();
          loggedIn = true;
          await run(client, job);
          break;
        } catch (error) {
          client?.close();
          client = undefined;
          // 530 at the start is a wrong user name or password: asking again does not help
          if (attempt === TRIES || (!loggedIn && error instanceof FTPError && error.code === 530)) throw error;
          console.warn(`Trying again after: ${error.message}`);
          await wait(attempt * 2000);
        }
      }
    }
    if (client) free.push(client);
  };
  await Promise.all(Array.from({ length: Math.min(CONNECTIONS, queue.length) }, worker));
}

/** One job on one connection, with its answer. */
async function once(run) {
  let answer;
  await work([0], async (client) => {
    answer = await run(client);
  });
  return answer;
}

/** The files of the last upload with their fingerprints; empty the first time. */
async function lastUpload(client) {
  if (!(await client.list()).some((entry) => entry.name === LIST)) return {};
  const parts = [];
  await client.downloadTo(new Writable({ write: (chunk, _, done) => (parts.push(chunk), done()) }), LIST);
  return JSON.parse(Buffer.concat(parts).toString("utf8")).files;
}

/**
 * Files of earlier builds that are not in the list of the last upload, for example from an upload by hand.
 * Only names that Next.js itself gives are looked at, so everything else on the server is safe.
 */
async function leftovers(client, folder = "") {
  const found = [];
  for (const entry of await client.list(folder)) {
    const path = posix.join(folder, entry.name);
    if (entry.isDirectory) found.push(...(await leftovers(client, path)));
    else if (!(path in now) && (path.startsWith("_next/") || path.includes("/__next."))) found.push(path);
  }
  return found;
}

/** Every folder that holds one of these files, parents first. */
function foldersOf(files) {
  const folders = new Set();
  for (const file of files) for (let f = posix.dirname(file); f !== "."; f = posix.dirname(f)) folders.add(f);
  return [...folders].sort((a, b) => a.length - b.length);
}

const contents = new Map();
for (const entry of await readdir(OUT, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const file = relative(OUT, path).replaceAll("\\", "/");
  if (!isUnused(file)) contents.set(file, await readFile(path));
}
if (!contents.has("index.html")) throw new Error("There is no website in the folder out; run `npm run build` first");
const now = Object.fromEntries([...contents].map(([file, body]) => [file, createHash("sha256").update(body).digest("hex").slice(0, 16)]));

const before = await once(lastUpload);
const send = Object.keys(now).filter((file) => EVERYTHING === "true" || before[file] !== now[file]);
const old = Object.keys(before).filter((file) => !(file in now));
if (EVERYTHING === "true") old.push(...(await once((client) => leftovers(client))).filter((file) => !(file in before)));
console.log(`${contents.size} files: ${send.length} to send, ${old.length} to delete`);

const known = new Set(EVERYTHING === "true" ? [] : foldersOf(Object.keys(before)));
const folders = foldersOf(send).filter((folder) => !known.has(folder));
if (folders.length) {
  await once(async (client) => {
    // the answer "exists already" is fine; a folder that is really missing shows up at the first file in it
    for (const folder of folders) await client.sendIgnoringError(`MKD ${folder}`);
  });
}

const upload = (client, file) => client.uploadFrom(Readable.from([contents.get(file)]), file);
await work(
  send.filter((file) => !isPage(file)),
  upload,
);
await work(send.filter(isPage), upload);

await work(old, async (client, file) => {
  try {
    await client.remove(file);
  } catch (error) {
    // somebody may have deleted it by hand
    if (!(error instanceof FTPError)) throw error;
    console.warn(`Not deleted: ${file} (${error.message})`);
  }
});
const used = new Set(foldersOf(Object.keys(now)));
const empty = foldersOf(old).filter((folder) => !used.has(folder));
if (empty.length) {
  await once(async (client) => {
    // deepest first; the server keeps a folder that still holds something else
    for (const folder of empty.reverse()) await client.sendIgnoringError(`RMD ${folder}`);
  });
}

await once((client) => client.uploadFrom(Readable.from([Buffer.from(JSON.stringify({ version: VERSION, files: now }))]), LIST));
for (const client of free) client.close();
console.log("Uploaded.");

if (SITE_URL) {
  const response = await fetch(`${SITE_URL.replace(/\/$/, "")}/?check=${Date.now()}`, { signal: AbortSignal.timeout(30_000) });
  const online = Buffer.from(await response.arrayBuffer());
  if (!response.ok || !online.equals(contents.get("index.html"))) {
    throw new Error(`The homepage online (${response.status}) is not the one just uploaded. Are FTP_FOLDER and SITE_URL right?`);
  }
  console.log("The homepage online is the new one.");
}
