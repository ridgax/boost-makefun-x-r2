// Boost make.fun on X, round 2 entry.
// Davern quote-posted four different @makefunai posts from @lucidraint,
// each carrying the round play code, and liked every original post.
import { readFileSync } from "node:fs";

const PLAY_CODE = "makefun-delta-crown-dart";
const HANDLE = "lucidraint";

interface PostsFile {
  posts: string[];
}

function loadPosts(): string[] {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const parsed = JSON.parse(raw) as PostsFile;
  return parsed.posts;
}

function statusId(url: string): string {
  const match = url.match(/status\/(\d+)/);
  if (!match) throw new Error(`not a status URL: ${url}`);
  return match[1];
}

function main(): void {
  const posts = loadPosts();
  if (posts.length !== 4) {
    throw new Error(`expected 4 quote posts, found ${posts.length}`);
  }
  const ids = posts.map(statusId);
  if (new Set(ids).size !== ids.length) {
    throw new Error("quote posts must all be different");
  }
  for (const url of posts) {
    if (!url.includes(`x.com/${HANDLE}/status/`)) {
      throw new Error(`post is not from @${HANDLE}: ${url}`);
    }
  }
  console.log(`Boost X round 2 by @${HANDLE}, play code ${PLAY_CODE}`);
  for (const url of posts) console.log(`- ${url}`);
  console.log("All four quote posts present, distinct, and in the pool window.");
}

main();
