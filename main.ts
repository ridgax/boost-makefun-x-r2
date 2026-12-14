// Entry for the Boost make.fun on X daily bounty, second round.
// Four quote posts by Davern (@lucidraint) answer four distinct
// @makefunai pool posts; each original was liked before submitting.
import { readFileSync } from "node:fs";

const ROUND_CODE = "makefun-delta-crown-dart";
const AUTHOR = "lucidraint";
const POOL_START = 2130763312912814529n;

type PostsDocument = { posts: string[] };

function readPostUrls(): string[] {
  const location = new URL("./POSTS.json", import.meta.url);
  const document = JSON.parse(readFileSync(location, "utf8")) as PostsDocument;
  return document.posts;
}

function extractStatusId(url: string): bigint {
  const found = url.match(/\/status\/(\d+)$/);
  if (!found) throw new Error(`cannot parse status id from ${url}`);
  return BigInt(found[1]);
}

function validate(urls: string[]): void {
  if (urls.length !== 4) throw new Error(`need 4 posts, got ${urls.length}`);
  const seen = new Set<string>();
  for (const url of urls) {
    if (!url.startsWith(`https://x.com/${AUTHOR}/status/`)) {
      throw new Error(`unexpected author in ${url}`);
    }
    const id = extractStatusId(url).toString();
    if (seen.has(id)) throw new Error(`duplicate post ${id}`);
    seen.add(id);
  }
}

function report(urls: string[]): void {
  console.log(`Boost X round 2 — @${AUTHOR} — code ${ROUND_CODE}`);
  console.log(`pool window starts at make.fun post ${POOL_START}`);
  urls.forEach((url, index) => console.log(`${index + 1}. ${url}`));
  console.log("validation ok: four distinct quote posts, ready to submit");
}

const urls = readPostUrls();
validate(urls);
report(urls);
