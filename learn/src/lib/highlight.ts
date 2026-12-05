export interface Token {
  text: string;
  kind: 'plain' | 'keyword' | 'builtin' | 'function' | 'number' | 'string' | 'comment';
}

const PATTERN =
  /(#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|return|for|in|if|elif|else|not|and|or|break|continue|while|import|from|try|except|with|True|False|None)\b|\b(len|range|list|dict|int|float|str|set|print)\b|\b([A-Za-z_]\w*)(?=\()|\b(\d+(?:\.\d+)?)\b/g;
const KINDS = ['comment', 'string', 'keyword', 'builtin', 'function', 'number'] as const;

/** Colours one line of Python. Joining the token texts gives the line back unchanged. */
export function highlightPython(line: string): Token[] {
  const tokens: Token[] = [];
  let end = 0;
  for (const match of line.matchAll(PATTERN)) {
    if (match.index > end) tokens.push({ text: line.slice(end, match.index), kind: 'plain' });
    const group = match.slice(1).findIndex((value) => value !== undefined);
    tokens.push({ text: match[0], kind: KINDS[group] });
    end = match.index + match[0].length;
  }
  if (end < line.length) tokens.push({ text: line.slice(end), kind: 'plain' });
  return tokens;
}
