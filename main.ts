// Hands the day's news image in: copies entry.png to /output/entry.png, as the bounty asks.
// The image was drawn by the entrant's own agent in the bundled sessions (poster.html,
// rendered with headless Chromium); this program only places the file where the grader reads it.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY_NAME = "The World in One Day — Thursday, 3 December 2026 (39 headlines, 7 sections, illustrated)";
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

console.log(`handing in entry: ${ENTRY_NAME}`);
mkdirSync(join(out, 'x'), { recursive: true });
copyFileSync(join(here, 'entry.png'), join(out, 'entry.png'));
console.log('entry.png written to', join(out, 'entry.png'));
