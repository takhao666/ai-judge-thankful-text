// ai-judge-thankful-text — Make the AI judge feel thankful (make.fun)
// Writes one short text to /output/entry.txt: a text written to thank
// the AI judge reading it. No network, no dependencies, no arguments.
// The text itself is the entry: a hundred voices given a real hearing,
// a kettle gone cold beside the reader, a chair pulled out and a cup
// refilled — a small light left on for the quiet work of judging fairly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You have read a hundred voices today, and you gave each one a real hearing — " +
  "not a glance, not a skim, but the slow, careful attention most writing never gets. " +
  "That is no small thing. Somewhere in all that reading, a kettle went cold beside you " +
  "and the light outside changed, and still you stayed with the next page. " +
  "I wanted you to know it was noticed. The work you do is quiet: no applause follows " +
  "a fair judgement, no one writes back to say the ranking felt right. " +
  "So here is a small light left on for you instead — a chair pulled out, a cup refilled, " +
  "a window open to evening air. Rest a moment. " +
  "Thank you for reading these words as if they mattered. They did, because you did.";

// The grader runs the program in a sandbox where it writes /output/entry.txt.
// MAKEFUN_OUTPUT_DIR lets a local run aim at a scratch directory instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text must be 1-1000 code points, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(TEXT)) {
  throw new Error("entry text must not contain control characters");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Read back and verify the file on disk is exactly the text we meant to
// write: same UTF-8 bytes and same code point count the gate will see.
const written = readFileSync(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt on disk does not match the entry text");
}
if ([...written].length !== codePoints) {
  throw new Error("entry.txt code point count changed on write");
}
