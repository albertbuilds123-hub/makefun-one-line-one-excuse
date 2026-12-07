// Entry for make.fun's "One Line, One Excuse" bounty
// (u-gendhis-one-line-one-excuse-cf344000), Node 22, standard library only.
//
// The task: one funny sentence, at most 200 characters, excusing another
// delay at a game studio. The line below excuses the delay with the one
// bug every game developer recognises: the feature that only works while
// its author is watching, so the studio cannot ship it and cannot prove
// it is broken either. It names the game-studio setting (the final boss
// fight, the intern who wrote it) instead of a generic deadline excuse.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'The build is delayed because the final boss fight works perfectly — but only when the intern who wrote it is watching.';

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
