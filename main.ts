// Boost X entry validator — Node.js standard library only.
// Reads POSTS.json beside this file, validates the quoted X posts,
// and copies POSTS.json into MAKEFUN_OUTPUT_DIR when that env var is set.

import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const data = JSON.parse(raw);

if (!data || typeof data !== "object" || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts: unknown[] = data.posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error(`posts must contain 1 to 4 entries, got ${posts.length}`);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{15,})$/;
const seen = new Set<string>();
let account: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("every post must be a string URL");
  }
  const match = pattern.exec(entry);
  if (!match) {
    throw new Error(`invalid X post URL: ${entry}`);
  }
  const handle = match[1].toLowerCase();
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    throw new Error(`all posts must come from one account, found @${handle} and @${account}`);
  }
  if (seen.has(entry)) {
    throw new Error(`duplicate post URL: ${entry}`);
  }
  seen.add(entry);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
}

console.log(`Boost X 23 December 2026: ${posts.length} post(s) from @${account} validated OK`);
console.log(outputDir ? `POSTS.json copied to ${outputDir}` : "MAKEFUN_OUTPUT_DIR not set, validation only");
for (const entry of posts) {
  console.log(` - ${entry}`);
}
