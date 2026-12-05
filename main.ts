// The Apology After the Wrong Fix — one-line apology entry.
// Writes the apology line to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry — I was so sure I'd fixed the bug that I already wrote the postmortem, then discovered the bug I'd fixed belonged to a completely different app.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
