import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Single-sentence late excuse: the bus stopped for a dog in a raincoat,
// and the speaker refuses to honk through a moment like that.
const cause = "I'm late because the bus driver stopped to applaud a dog in a raincoat,";
const verdict = "and honestly, some moments you don't honk through.";
const entry = `${cause} ${verdict}`;

// Structural checks: exactly one sentence, excuse + fresh image present.
const sentences = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentences.length !== 1 || !entry.endsWith("."))
  throw new Error("gate: must be one sentence ending in a full stop");
if (entry.split(/\s+/).length > 28) throw new Error("gate: too wordy");
for (const word of ["late", "bus", "dog", "raincoat"])
  if (!entry.includes(word)) throw new Error(`gate: missing ${word}`);
if (entry.length < 1 || entry.length > 160)
  throw new Error(`gate: ${entry.length} chars outside 1-160`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
