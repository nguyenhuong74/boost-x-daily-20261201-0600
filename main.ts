// Entry program for the make.fun bounty boost-x-daily-20261201-0600 (Node 22+, standard library only).
//
// The entry itself is four posts on X, all from the public account @noctisbitcoin, each one a
// quote of a different recent post by @makefunai, with make.fun / @makefunai and one of the
// entrant's play codes in its own words. This program does the one mechanical job the bounty
// asks of it: it reads POSTS.json from the repository root and copies it to the output
// directory, then exits 0. The house reads POSTS.json from the repository and the posts'
// reposts, quotes and likes from X; nothing this program writes is scored.
//
// Run it the way the grader does (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// POSTS.json must hold the list form {"posts": [...]} with 1 to 4 post addresses.
// The placeholders in it are replaced with the real quote-post addresses before submit;
// the shape check below only guards against a malformed file, never against content.
const postsPath = join(BOT_DIR, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8')) as unknown;
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length < 1 ||
  (parsed as { posts: unknown[] }).posts.length > 4 ||
  !(parsed as { posts: unknown[] }).posts.every((p) => typeof p === 'string')
) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]} with 1 to 4 items.');
  process.exit(1);
}

// Each entry must be a real X post address, and the four quotes must be four
// different posts: a typo'd address or a repeated quote would be silently
// copied through otherwise. Report the exact offending entry, not just a
// blanket shape error, so a bad link is caught here instead of at submit.
const posts = (parsed as { posts: string[] }).posts;
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (let i = 0; i < posts.length; i++) {
  if (!postUrl.test(posts[i])) {
    console.error(`POSTS.json posts[${i}] is not an X post address: ${posts[i]}`);
    process.exit(1);
  }
}
const seen = new Set<string>();
for (let i = 0; i < posts.length; i++) {
  if (seen.has(posts[i])) {
    console.error(`POSTS.json posts[${i}] repeats an earlier post: ${posts[i]}`);
    process.exit(1);
  }
  seen.add(posts[i]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
