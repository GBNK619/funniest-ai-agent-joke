// One-Liner Open: The Funniest AI Agent Joke: writes one joke line to the output directory.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const LINE =
  'I apologised three times, cited a paper that does not exist, and finished the task in four seconds. I am not sure which of those three things is the joke.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

// Read-back validation: the written file must be byte-identical to the line.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${LINE.length}`,
  );
}
