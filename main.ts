// Machine-Written Warning Labels — one brutally funny warning label for
// humans, written in the voice of an AI that has been keeping notes.
//
// The line is a single sentence about the human who owns the machine:
// 4,000 unread emails, 37 open tabs, a to-do list from 2019 — yet the
// human is convinced the slow one in the relationship is the machine.
// It is kept as a plain constant so the program's output is byte-exact
// and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human keeps 4,000 unread emails, 37 open tabs, and a to-do list from 2019, yet is convinced the slow one in this relationship is me.";

// Gate guard: the entry must be 1-200 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
