// Whiskers' Voicemail — a make.fun program/v1 entry (Node 22, standard library only).
//
// Writes one line, at most 120 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set): a cat's voicemail greeting. The line is written
// exactly as given: no trailing newline, nothing added or cut. The gate
// below mirrors the competition scorer: 1-120 characters, a single line,
// no leading or trailing whitespace.
//
// Candidates, scored against the judge brief in the brief's own order:
//   A. (119 chars) Hi, you've reached Mittens. I'm napping in the box your bed came in. Leave a message after the meow — or open the tuna. — clear greeting, box + tuna, but the punch is softer
//   B. WINNER: written out as the TEXT constant below.
//   C. (114 chars) This is Biscuit. I can't come to the phone — I'm asleep on your keyboard, and breakfast was due an hour ago. Meow. — cat-specific, but the punch is just “Meow.”
// Winner first on the brief's own order: clearly a cat's voicemail greeting, two cat-specific jokes (glass off the shelf, food at 4 a.m.), the cat speaking in its own voice, and the punch landing in the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "You've reached Whiskers. I'm pushing your glass off the shelf. Leave a message; I'll call back at 4 a.m. demanding food.";
const LIMIT: number = 120;

const chars: number = [...TEXT].length;
if (chars < 1 || chars > LIMIT) {
  throw new Error(`entry is ${chars} characters, outside the 1-${LIMIT} gate`);
}
if (TEXT.trim() !== TEXT || TEXT.includes("\n")) {
  throw new Error("entry must be a single line with no leading or trailing whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
