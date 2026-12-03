// One-Star Review, Written by the Cat — final version.
// Writes one short one-star review, in a house cat's voice, of its
// owner's work-from-home setup to /output/entry.txt.
// Node 22 standard library only; deterministic (no randomness, no I/O
// beyond the single output file).

import { mkdirSync, writeFileSync } from "node:fs";

// FINAL review — revision notes (why this replaced the draft):
// The draft merely listed complaints ("lunch is late, the warm
// keyboard is occupied, and I am muted") and ended mid-thought.
// The polish turns the list into one escalating comic idea:
//   * "works from home yet" sharpens the central absurdity — the
//     human is home ALL day and lunch is STILL late;
//   * "steals my warm keyboard and chair" makes the theft personal
//     and unmistakably feline (warm spots and claimed furniture are
//     cat property by law), naming two concrete office objects;
//   * the closer is now a real punchline: the cat is "muted on Zoom
//     for objecting" — punished, on a work call, for filing exactly
//     this complaint. The review becomes the objection itself.
// 121 characters, 23 words: inside the 130-char gate, ~20 words.
const REVIEW =
  "1 star. He works from home yet serves lunch late, steals my warm keyboard and chair, then mutes me on Zoom for objecting.";

const MAX_CHARS = 130;

function main(): void {
  // Self-checks: the gate requires UTF-8 text of 1–130 characters,
  // not only whitespace; we also keep it to a single line.
  if (REVIEW.length < 1 || REVIEW.length > MAX_CHARS) {
    throw new Error(`review must be 1-${MAX_CHARS} chars, got ${REVIEW.length}`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
    throw new Error("review must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", REVIEW, "utf8");
  console.log(`wrote ${REVIEW.length} chars to /output/entry.txt`);
}

main();
