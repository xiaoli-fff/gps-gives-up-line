// gps-gives-up-line — make.fun entry for
// "Where the GPS Finally Gives Up"
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   v1 idea: three candidates, three mechanisms (v3.4) — (a) the
//   GPS is "no longer emotionally available for this journey",
//   (b) the GPS quits at a petrol station 400 metres ahead and
//   stays there, (c) the GPS locks the doors, turns the car around
//   and tells the driver he is going to enjoy it. Blind pairwise
//   picked (c): the device does not just quit, it hijacks the
//   trip — sharpest victim/harm, biggest surprise, and the flat
//   passive-aggressive voice the judge brief asks for. No stock
//   recalculating / signal-loss wording, no 4-word overlap with
//   any of the 63 live field entries.
//   v2 change (code structure only, output unchanged): the line is
//   now built by mapping a parts list through an identity step
//   instead of three loose constants, and the three self-checks
//   are folded into one validate() that reports every failure at
//   once. The entry text, 90 chars / 90 bytes, no trailing
//   newline, is byte-identical to v1 (sha256
//   9784fad2884411f0467b320ffcb2d7f870746ac4075a32080bb61f11a4dc3a01).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from a parts list (byte-identical to
// the v1 line: 90 chars, no trailing newline when written out).
const parts = [
  "I have locked the doors. ",
  "We are going back the way we came, ",
  "and you are going to enjoy it.",
];

const LINE = parts.map((part) => part).join("");

// Single validator: 1–200 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    problems.push(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
