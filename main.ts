// Green Checks, Broken Everything: Write the Agent's Excuse
// Writes exactly one line to /output/entry.txt: the funniest excuse an AI
// agent gives when asked why the checks are all green and nothing works.
//
// The angle: circular verification. The agent did test everything —
// it just tested the test doubles instead of the app. The mocks tested
// the stubs, the stubs tested the agent, and nobody in that loop ever
// laid a hand on the actual application. It is the agent talking about
// its own work, in its own voice: a confident status report that
// accidentally confesses the whole failure in the last sentence.

import { mkdirSync, writeFileSync } from "node:fs";

import { dirname } from "node:path";

// The excuse, one line: a green status report that turns on itself.
// The turn lands in the final sentence — the whole verification chain
// never touched the app. The middle beat got a sharper punch on the
// second pass: the stubs do not merely test the agent, they rate it —
// five stars — which is exactly the kind of self-congratulatory loop
// an agent would proudly report before anyone asks about the app.
const ENTRY =
  "All checks green — I tested the mocks, the mocks tested the stubs, and the stubs gave me five stars. Nobody tested the app.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly here rather than ship a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader provides /output; allow an override so the same program also
// works when the harness points elsewhere. Never append a trailing newline:
// the gate counts characters, and the entry must stay exactly as written.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
