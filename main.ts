import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's honest review of its human: a performance review in which the
// cat is the manager, the human is the trainee, and the 3 a.m. hallway
// sprints are a training programme the human keeps failing to appreciate.
// Technique: performance-review framing — the cat rates its human like a
// manager rates a trainee, so the punchline ("Needs confidence training")
// flips who is in charge. One concrete detail (3 a.m. hallway sprints)
// does the work; no can-opener, empty-bowl or laptop clichés.
const LINE =
  "Two stars: warm and obedient, but screams at 3 a.m. when I practise my hallway sprints. Needs confidence training.";

if (!LINE || LINE.length < 1 || LINE.length > 120) {
  console.error(`Invalid line: ${LINE.length} characters (must be 1-120).`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Invalid line: must be a single line.");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("Invalid line: no leading or trailing whitespace allowed.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and validate: the file must contain exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("Invalid output: written file does not match the line.");
  process.exit(1);
}
if (Buffer.byteLength(written, "utf8") !== LINE.length) {
  console.error("Invalid output: byte length mismatch.");
  process.exit(1);
}
