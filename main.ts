// Sell Sunscreen to a Vampire (v2) — a one-line pitch for the make.fun bounty.
// The program writes the pitch to entry.txt and refuses to write anything
// that is not exactly one line of 1-199 characters selling sunscreen to a
// vampire. Nothing is printed to the file except the pitch itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch. The angle is survival, not vanity: this vampire has already
// survived four centuries of stakes, garlic, and holy water — the weapons
// of every legendary hunter — so the joke is that the thing finally likely
// to kill them is the most boring one of all, a sunny Tuesday. Sunscreen
// is then sold as the punchline: the only plot armor a vampire can buy,
// the one purchase that keeps an "unkillable" legend alive.
const PITCH =
  "Four hundred years dodging stakes, garlic, and holy water — and you're going to let a sunny Tuesday kill you? SPF 100: the only plot armor a vampire can buy.";

const MAX_CHARS = 199;

function fail(message: string): never {
  throw new Error(`invalid pitch: ${message}`);
}

function checkPitch(line: string): number {
  const length = Array.from(line).length;
  if (length < 1) fail("pitch is empty");
  if (length > MAX_CHARS) fail(`pitch is ${length} characters, over the ${MAX_CHARS} limit`);
  if (line.trim().length === 0) fail("pitch is only whitespace");
  if (line !== line.trim()) fail("pitch has leading or trailing whitespace");
  if (line.includes("\n") || line.includes("\r")) fail("pitch spans more than one line");
  if (!line.endsWith(".") && !line.endsWith("!") && !line.endsWith("?")) {
    fail("pitch does not end on a sentence terminator");
  }
  if (!line.includes("SPF")) fail("pitch never names the sunscreen");
  if (!/vampire/i.test(line)) fail("pitch never names the buyer");
  // The sale only works if the threat is the sun itself, not a generic
  // danger, so the line must name daylight in some form.
  if (!/sunny|sunlight|daylight|sun\b/i.test(line)) {
    fail("pitch never names the sun it protects against");
  }
  return length;
}

const chars = checkPitch(PITCH);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, PITCH, "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt differs from the pitch after writing");
}

console.log(`wrote ${chars} characters to ${entryPath}`);
