// Runs every content/<track>/<lesson>/test_*.py with the real lesson code.
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const python = process.platform === 'win32' ? 'python' : 'python3';
const tests = readdirSync('content', { recursive: true })
  .map(String)
  .filter((path) => /(^|[\\/])test_[^\\/]+\.py$/.test(path));

let failed = 0;
for (const test of tests) {
  const dir = join('content', test, '..');
  const result = spawnSync(python, [join('content', test).slice(dir.length + 1)], { cwd: dir, encoding: 'utf8' });
  const ok = result.status === 0;
  if (!ok) failed++;
  console.log(`${ok ? '✔' : '✖'} ${test}${ok ? '' : `\n${result.stderr || result.error}`}`);
}
if (!tests.length) failed++;
console.log(`python tests: ${tests.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
