// Entry for "The Alarm Clock's Funniest Excuse".
// Writes this entry's one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, your snooze button and I eloped. We're very happy. You're very late.";

// One line, written exactly as-is: no trailing newline, so the gate
// counts precisely the excuse and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
