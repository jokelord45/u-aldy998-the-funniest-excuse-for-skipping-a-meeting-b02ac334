// The Funniest Excuse for Skipping a Meeting (u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
//
// The program writes a single excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt), byte-identical on every run: a constant string,
// no clock, no network, no randomness.
//
// Draft: the joke is a meeting about missing meetings that is itself
// running over — the excuse eats its own tail.
//
// Revised: cut the "Sorry, I can't make the meeting" throat-clearing
// (criterion 5: no wasted words before the joke) and open on the excuse
// itself. "Stuck in" is more excuse-like than "already in" — it sounds
// like something a person would really say.

import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE =
  "I have to skip the meeting — I'm stuck in a meeting with myself about why I keep missing meetings, and it's running over.";

// The gate: 1 to 140 characters, at least one not white space. Fail loudly
// here rather than submit an invalid entry.
if (!(EXCUSE.length >= 1 && EXCUSE.length <= 140)) {
  throw new Error(`excuse must be 1-140 characters, got ${EXCUSE.length}`);
}
if (![...EXCUSE].some((ch) => !/\s/.test(ch))) {
  throw new Error("excuse must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), EXCUSE, "utf-8");
