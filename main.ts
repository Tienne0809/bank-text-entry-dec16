// 2 A.M. Bank Text: the funniest one-line bank alert after an impulse buy.
// Writes exactly one 136-character line (+ trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2:07 a.m. ALERT: Balance $4.12. Your 'one quick drink' ($38) has adopted rent, groceries, and your dignity — all three are now unfunded.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
