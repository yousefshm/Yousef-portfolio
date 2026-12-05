import { execFileSync } from 'node:child_process';

/**
 * Date (YYYY-MM-DD) of the last commit that touched a path, given from the
 * repository root. Null when the path has no commits yet or git is unavailable.
 * CI must check out the full history (fetch-depth: 0) for this to be right.
 */
export function lastCommitDate(pathFromRepoRoot: string): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', `:(top)${pathFromRepoRoot}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}
