// The Funniest Thing Your Washing Machine Would Say — make.fun program/v1.
// Writes one line, under 280 characters, in the washing machine's own
// voice to /output/entry.txt.
//
// The machine confesses, smugly and mid-spin: it ate the left sock, and
// the sock is in there with the coins, the hair ties and the owner's
// dignity, spinning at 1,200 rpm while the dryer takes the blame. The
// joke only a washing machine can tell — drum, spin, sock thief, and a
// misdirect aimed at the appliance next door.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I ate your left sock. Not lost — eaten. It is in here with the coins, the hair ties and your dignity, spinning at 1,200 rpm while you interrogate the dryer like an amateur.";

function checkGate(line: string, maxChars: number): number {
  const chars = [...line].length;
  if (chars < 1 || chars > maxChars) {
    throw new Error(`entry line is ${chars} characters, must be 1-${maxChars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  return chars;
}

// Gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space.
const chars = checkGate(LINE, 280);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);

// Read-back verification: the bytes on disk must equal the line, with no
// trailing newline or extra whitespace smuggled in.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `read-back mismatch: file is ${[...readBack].length} chars, ` +
      `expected ${chars} chars`,
  );
}
console.log(`verified read-back: ${chars} characters, exact match`);
