// Your Cat's One-Line Review of Your Life Choices
//
// The line is a star-rated review in the cat's own voice, and the
// rating itself does the judging: four stars for the flat the
// promotion bought, two for the heating, one for the man. Each score
// is priced in cat currency — career becomes shelter, money becomes
// warmth — and the descending numbers set up the turn on the last
// words, where the human who paid for the home is demoted to knocking
// before he enters the cat's bedroom. One escalation, one concrete
// and irreversible consequence, no clause wasted on the human's
// résumé.
//
// Revision note: the first draft validated only the character count,
// the not-only-whitespace rule, and the single-line rule. It ran
// correctly from a foreign working directory, but a stray leading or
// trailing space in the literal would have silently changed the judged
// text, and a control character would have slipped through. This
// version also rejects leading/trailing white space and control
// characters, so the file the judge reads is exactly the line above.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four stars for the flat his promotion bought, two for the heating, one for the man — he now knocks before entering my bedroom.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. The task adds: a single line. The trailing
// newline counts against the 199.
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
