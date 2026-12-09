// Four Words, One Room: The Line You Said Out Loud
// Writes one single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (defaults to /output/entry.txt when the variable is unset).
import { writeFileSync, mkdirSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The client was still on speaker when I leaned back and said it. \"Honestly? We could've just emailed this.\"";

// Gate: 1-140 characters, single line, no trailing newline, valid UTF-8.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140 characters`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verify: read the file back byte-for-byte and re-check the gate.
// The entry is written with no trailing newline so the file is exactly the
// entry text, one line, 106 characters.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from entry");
}
if (back.length < 1 || back.length > 140 || /\n|\r/.test(back)) {
  throw new Error("round-trip verification failed: gate check on written file");
}
if (back.trim().length === 0) {
  throw new Error("round-trip verification failed: entry is only whitespace");
}
