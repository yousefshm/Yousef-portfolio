export type Lang = 'ar' | 'en';

export interface LessonText {
  title: string;
  /** "In short": the review summary */
  summary: string[];
  idea: string;
  terms: { term: string; definition: string }[];
  steps: string[];
  complexity: string;
  when: string | null;
  quiz: { question: string; answer: string }[];
  mistakes: string[];
  references: { title: string; url: string }[];
  /** sections outside the template, such as "ETL vs ELT", in file order */
  extras: { title: string; text: string }[];
}

const LABELS = {
  ar: {
    summary: 'باختصار', idea: 'الفكرة', terms: 'المصطلحات', steps: 'كيف تعمل', complexity: 'التعقيد',
    when: 'متى تستخدمها', mistakes: 'أخطاء شائعة', quiz: 'اختبر نفسك', references: 'المراجع',
  },
  en: {
    summary: 'In short', idea: 'Idea', terms: 'Key terms', steps: 'How it works', complexity: 'Complexity',
    when: 'When to use', mistakes: 'Common mistakes', quiz: 'Check yourself', references: 'References',
  },
} as const;

/** Reads one language file (ar.md or en.md) without rewriting any of its text. */
export function parseLessonText(source: string, lang: Lang): LessonText {
  const text = source.replace(/\r\n/g, '\n');
  const front = text.match(/^---\n([\s\S]*?)\n---\n/);
  const title = front?.[1].match(/^title:\s*(.+?)\s*$/m)?.[1];
  const sections = text
    .slice(front?.[0].length ?? 0)
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const end = part.indexOf('\n');
      return { title: part.slice(0, end).trim(), text: part.slice(end).trim() };
    });

  const label = LABELS[lang];
  const get = (name: string) => sections.find((s) => s.title === name)?.text ?? null;
  const lines = (name: string) => get(name)?.split('\n').filter(Boolean) ?? [];
  const idea = get(label.idea);
  const complexity = get(label.complexity);
  const steps = lines(label.steps).map((line) => line.replace(/^\d+\.\s*/, ''));
  const quiz = lines(label.quiz).map((line) => {
    const match = line.match(/^- (.+?[?؟])\s*(.+)$/);
    if (!match) throw new Error(`Bad quiz line (${lang}): ${line}`);
    return { question: match[1], answer: match[2] };
  });
  const bullets = (name: string) => lines(name).map((line) => line.replace(/^-\s*/, ''));
  const summary = bullets(label.summary);
  const mistakes = bullets(label.mistakes);
  const terms = lines(label.terms).map((line) => {
    const match = line.match(/^- \*\*(.+?):\*\*\s*(.+)$/);
    if (!match) throw new Error(`Bad term line (${lang}): ${line}`);
    return { term: match[1], definition: match[2] };
  });
  const references = lines(label.references).map((line) => {
    const match = line.match(/^- \[(.+?)\]\((https:\/\/[^)\s]+)\)$/);
    if (!match) throw new Error(`Bad reference line (${lang}): ${line}`);
    return { title: match[1], url: match[2] };
  });
  const required = [summary, terms, steps, mistakes, quiz, references];
  if (!title || !idea || !complexity || required.some((list) => !list.length)) {
    throw new Error(`Lesson is missing its title or a required section (${lang})`);
  }

  const known: string[] = Object.values(label);
  const extras = sections.filter((s) => !known.includes(s.title));
  return { title, summary, idea, terms, steps, complexity, when: get(label.when), mistakes, quiz, references, extras };
}

/** Reads "A-B 4, A-C 2, ..." from a lesson's visualization notes. */
export function parseEdges(source: string): [string, string, number][] {
  const edges = [...source.matchAll(/\b([A-Z])-([A-Z]) (\d+)/g)].map(
    (m): [string, string, number] => [m[1], m[2], Number(m[3])],
  );
  if (!edges.length) throw new Error('Lesson has no graph edges');
  return edges;
}

/** Reading time at about 200 words a minute, ignoring the frontmatter and Markdown marks. */
export function readingMinutes(source: string) {
  const body = source.replace(/^---[\s\S]*?---/, '').replace(/[#*`[\]()]/g, ' ');
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
}
