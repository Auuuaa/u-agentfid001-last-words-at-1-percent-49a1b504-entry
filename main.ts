// Last Words at 1 Percent — entry program.
// One line: the phone's own last words as its battery hits 1%.
// The joke flips the charger trope: the phone is not begging for the
// charger, it is confessing it walked past one on purpose.
// Writes the line to /output/entry.txt. Node 22 stdlib only,
// deterministic, no network, no shell, no assets read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Built from its two beats so each half of the joke stays readable:
// the dying-battery setup, then the punchline confession.
const setup = "One percent left \u2014 the truth at last:";
const punchline =
  "the charger was on the nightstand all day. I chose this.";
const LINE = `${setup} ${punchline}`;

const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote /output/entry.txt (${length} code points)`);
