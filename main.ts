// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// The program writes one line — the office printer's own comeback — to
// /output/entry.txt. The line is fixed and deterministic: no time, no
// randomness, no input, so every run produces byte-identical output.
//
// The line: the printer has fed 214,003 sheets without a single thank-you,
// so it reframes the paper jam as its first lunch break since 2014 and holds
// the quarterly report hostage in its tray until somebody says please.
// Weary, literal, faintly passive-aggressive — the flat logic of a device
// that has counted every sheet it ever fed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "After feeding 214,003 sheets without a single thank-you, I have decided your paper jam is my first lunch break since 2014, and I am keeping the quarterly report in my tray until somebody says please.";

// The gate counts characters, not bytes: 1–240, not only whitespace.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-240 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file content itself is what the judge reads.
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the file on disk must be byte-identical to the line
// we intended, so a silent write failure can never ship a wrong entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
