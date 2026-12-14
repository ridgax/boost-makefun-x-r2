// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The work is the four quote posts on X listed in POSTS.json, each
// quoting a different @makefunai post and carrying the play code
// makefun-delta-crown-dart for the 2026-12-13 round (round 2 entry repo).
// This program just reads that list back and prints it, so the entry
// is self-describing when the harness runs it.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

function loadPosts(path: string): string[] {
  const raw = readFileSync(path, "utf8");
  const parsed = JSON.parse(raw) as PostsFile;
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return parsed.posts;
}

const PLAY_CODE = "makefun-delta-crown-dart";
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function validatePosts(posts: string[]): void {
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(`expected 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const url of posts) {
    if (!POST_URL.test(url)) {
      throw new Error(`not an X post address: ${url}`);
    }
    if (seen.has(url)) {
      throw new Error(`duplicate post: ${url}`);
    }
    seen.add(url);
  }
}

function main(): void {
  const posts = loadPosts(new URL("./POSTS.json", import.meta.url).pathname);
  validatePosts(posts);
  console.log(`Round 2: boosting @makefunai with ${posts.length} quote posts (${PLAY_CODE}):`);
  for (const [index, url] of posts.entries()) {
    console.log(`${index + 1}. ${url}`);
  }
}

main();
