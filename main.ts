// Adulthood, Reviewed in One Sentence — make.fun Mini entry.
// Writes one funny, painfully honest product-review sentence about being
// an adult to output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, at most 25 words, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "★★☆☆☆ Would not recommend: the subscription auto-renews, support never replies, and the free trial ended at eighteen.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

function main(): void {
  if (!ENTRY || !ENTRY.trim()) {
    throw new Error("entry is empty or only whitespace");
  }
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
  }
  const words = ENTRY.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ${MAX_WORDS} limit`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars, ${words} words to ${join(outDir, "entry.txt")}`);
}

main();
