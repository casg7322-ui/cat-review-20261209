// Your Cat's One-Line Review of Your Life Choices
//
// The line is a one-star review in the cat's own voice, and every
// life choice in it is priced as a cat loss. The promotion is judged
// three times over: it bought leather the cat must not scratch, a
// girlfriend allergic to the cat, and a lap that is gone until nine.
// Career, money, relationships and hours all go through feline
// judgment before the turn lands on the last words — the car costs
// three hundred tins of salmon, and the cat rides in a plastic box.
// The price stated in cat currency collides with the concrete,
// irreversible demotion: the human's upgrade is the cat's humiliation,
// and the sentence stops exactly where the insult lands.
//
// Revision note: round 2 ranked the previous line (a descending
// 4-2-1 star rating ending on the human knocking before entering the
// cat's bedroom) 576 of 3907. Its neighbours above it covered more
// of the judge's named domains — salary priced in salmon, hours
// priced as an empty lap, a love life vetoed — so this revision keeps
// a star-rated review frame but widens the verdict to all four
// domains and replaces the knock with a priced image: three hundred
// tins of salmon against a plastic box. The gate checks below are
// unchanged: character count including the trailing newline, not
// only white space, single line, no leading/trailing white space,
// and no control characters, so the file the judge reads is exactly
// the line above.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: his promotion bought leather I must not scratch, a girlfriend allergic to me, and no lap until nine — three hundred tins of salmon, and I ride in a plastic box.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. The task adds: a single line. The trailing
// newline counts against the 199. The line above is 170 characters,
// 171 with the newline and 173 UTF-8 bytes (the em dash is three
// bytes) — inside the gate, with the byte count kept in view because
// the leaderboard breaks exact win-rate ties toward the smaller text.
function checkGate(line: string): string[] {
  const problems: string[] = [];
  const written = line + "\n";
  if ([...written].length < 1 || [...written].length > 199) {
    problems.push(`written entry must be 1-199 characters, got ${[...written].length}`);
  }
  if (line.trim().length === 0) {
    problems.push("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    problems.push("entry line must not have leading or trailing white space");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("entry line must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    problems.push("entry line must not contain control characters");
  }
  return problems;
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  throw new Error(problems.join("; "));
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
