import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Sign on a Haunted Server Room Door
// Repo: elpablo61/makefun-haunted-sign
// The sign, in the ghost's own voice: one nightly ticket, one reveal.
// Finisher note: output is a single plain-text line (entry.txt) so the
// judge reads exactly the sign, nothing else.
const line =
  "I file a ticket every night at 3 a.m. Please stop closing it as duplicate. - The ghost in Rack 3";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(line);
