// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun (205 characters,
// well under the 280-character cap) to /output/entry.txt.
//
// The line covers everything the brief asks a grandma to understand:
// people and their robot helpers build little programs, enter them in
// contests, the judging happens in the open, and the best ones win money —
// wrapped in a bake-off scene she can picture in one reading.
import { mkdirSync, writeFileSync } from "node:fs";

const EXPLANATION =
  "Grandma, imagine a bake-off where people and their robot helpers whip up little programs, enter them in contests, and everyone watches the judges taste them in the open — the tastiest ones win real money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPLANATION, "utf8");
