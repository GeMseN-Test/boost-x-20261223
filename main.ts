// Boost X entry guard for the round closing 23 December 2026,
// 03:00 WIB. POSTS.json next to this file names the four quote
// posts from @xroot80. This program validates that list with no
// network access and mirrors it into MAKEFUN_OUTPUT_DIR when the
// grader provides one, so the house reads the same addresses.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));

function reject(why: string): never {
  throw new Error(`POSTS.json invalid: ${why}`);
}

if (typeof parsed !== "object" || parsed === null) {
  reject("top level must be an object");
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) reject("posts must be a list");
if (posts.length < 1) reject("at least one post is required");
if (posts.length > 4) reject("the round allows at most four posts");

const shape = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{15,})$/;
const seen = new Set<string>();
let account = "";
for (const entry of posts) {
  if (typeof entry !== "string") reject("every post must be a string");
  const match = shape.exec(entry);
  if (match === null) reject(`not a plain status address: ${entry}`);
  const owner = match[1].toLowerCase();
  if (account === "") account = owner;
  if (owner !== account) reject(`mixed accounts: ${entry}`);
  if (seen.has(match[2])) reject(`duplicate post: ${entry}`);
  seen.add(match[2]);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir !== undefined && outputDir !== "") {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, join(outputDir, "POSTS.json"));
  console.log(`POSTS.json copied to ${outputDir}`);
}
console.log(`ready: ${posts.length} quote post(s) by @${account}`);
console.log("round closes 23 Dec 2026 at 03:00 WIB; posts and likes stay public");
for (const id of seen) {
  console.log(`https://x.com/${account}/status/${id}`);
}
