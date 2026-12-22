// Boost X 23 December 2026 — entry validator for make.fun
// SPDX-License-Identifier: MIT
//
// Reads POSTS.json beside this file, validates the list of X post URLs,
// and copies POSTS.json into MAKEFUN_OUTPUT_DIR when that variable is set.
// Node standard library only; no dependencies.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const data = JSON.parse(raw);

if (!data || typeof data !== "object" || !Array.isArray(data.posts)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}

const posts: unknown[] = data.posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error(`posts must contain 1-4 URLs, got ${posts.length}`);
}

// https://x.com/<handle>/status/<id of 15+ digits>
const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{15,})$/;

const handles = new Set<string>();
const seen = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error(`each post must be a string URL, got ${typeof post}`);
  }
  const match = pattern.exec(post);
  if (!match) {
    throw new Error(`invalid X post URL: ${post}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post URL: ${post}`);
  }
  seen.add(post);
  handles.add(match[1].toLowerCase());
}

if (handles.size !== 1) {
  throw new Error(
    `all posts must come from one account, got ${[...handles].join(", ")}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
}

console.log(
  `Boost X 23 December 2026 entry OK: ${posts.length} post(s) from @${[...handles][0]}` +
    (outputDir ? `, copied POSTS.json to ${outputDir}` : ""),
);
for (const post of posts) {
  console.log(` - ${post}`);
}
