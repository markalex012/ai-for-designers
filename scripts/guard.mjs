// Publication guard (CLAUDE.md hard rules): fail if private material or secrets are tracked by Git.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

let files;
try {
  files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
} catch {
  console.log('Guard skipped: not a Git checkout.');
  process.exit(0);
}

const errors = [];
for (const f of files) {
  if (/\.docx$/i.test(f)) errors.push(`${f}: DOCX files must never be published`);
  if (/^private\//.test(f)) errors.push(`${f}: private/ must never be published`);
}

const TEXT = /\.(md|mdx|astro|ts|js|mjs|json|css|html|ya?ml|txt)$/i;
const SECRET = /(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const ALLOWED_EMAILS = new Set(['noreply@anthropic.com']);

for (const f of files.filter((x) => TEXT.test(x) && x !== 'scripts/guard.mjs')) {
  const text = readFileSync(f, 'utf8');
  if (SECRET.test(text)) errors.push(`${f}: looks like it contains a secret or key`);
  for (const m of text.match(EMAIL) ?? []) {
    if (!ALLOWED_EMAILS.has(m.toLowerCase())) errors.push(`${f}: contains e-mail address (${m}); owner approval required`);
  }
}

if (errors.length) {
  console.error(`Publication guard failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`Publication guard OK: ${files.length} files checked.`);
