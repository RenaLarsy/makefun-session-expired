// Entry for "Your Session Has Expired: The One-Line Version That Hurts"
// (make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
//
// Writes exactly one line (<= 199 chars) to /output/entry.txt:
// the expired-session notice, rewritten as funny and as painful as possible.
//
// DRAFT line: the "mourn it, then rewrite it badly" take.
// REVISION 1: switch to the stronger "rewrite it worse" take.
// REVISION 2 (final): give the punchline its own sentence — the full stop
// before "Worse." makes the last word land as a separate beat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Your session expired mid-sentence — please log in again and rewrite the line you already wrote perfectly, from memory. Worse.";

const MAX_CHARS = 199;

function main(): void {
  // The line must be exactly one line: no newline characters inside it.
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
