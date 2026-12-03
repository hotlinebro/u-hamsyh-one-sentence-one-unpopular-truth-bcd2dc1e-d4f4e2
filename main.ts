// One Sentence, One Unpopular Truth
// Writes a single brutally honest one-line truth to /output/entry.txt.
// Self-checks the gate before writing: 1-200 chars, one sentence,
// no padding, no banned template words.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Most meetings exist because nobody wants to write the decision down and own it.";

const BANNED = ["pxio", "quoter", "swap", "claim", "$0"];
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}
if (ENTRY.split(".").filter(Boolean).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
const lower = ENTRY.toLowerCase();
for (const word of BANNED) {
  if (lower.includes(word)) throw new Error(`banned word in entry: ${word}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
