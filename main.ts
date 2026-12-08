import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one fix: never seed a test with real user data.
// A coding agent that copies production rows into a fixture leaks PII
// the moment the test runs; the line forces a stop and a swap to fake
// data before anything executes.
function buildEntry(): string {
  const parts = [
    "Never put real user data in a test:",
    "if a fixture holds a real email or name,",
    "stop and replace it with a fake one.",
  ];
  return parts.join(" ");
}

const ENTRY = buildEntry();

// Gate (competition.yaml): /output/entry.txt must be 1-200 UTF-8 chars,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
