export type Lang = 'ar' | 'en';

export interface LessonText {
  title: string;
  idea: string;
}

const IDEA_LABEL: Record<Lang, string> = { ar: 'الفكرة', en: 'Idea' };

export function parseLesson(body: string, lang: Lang): LessonText {
  const heading = body.match(/^# (.+?) \| (.+?)\s*$/m);
  const idea = body.match(new RegExp(`^\\*\\*${IDEA_LABEL[lang]}:\\*\\*\\s*(.+?)\\s*$`, 'm'));
  if (!heading || !idea) throw new Error(`Lesson is missing its title or idea (${lang})`);
  return { title: lang === 'en' ? heading[1] : heading[2], idea: idea[1] };
}

/** "01-bubble-sort" -> "bubble-sort" */
export const toSlug = (id: string): string => id.replace(/^\d+-/, '');

export interface Lesson extends LessonText {
  steps: string[];
  complexity: string;
  when: string | null;
  quiz: { question: string; answer: string }[];
  code: string;
  /** optional extra comparison paragraph, e.g. ETL vs ELT */
  compare: { title: string; text: string } | null;
}

const LABELS = {
  ar: { section: 'العربية', steps: 'كيف تعمل', complexity: 'التعقيد', when: 'متى تستخدمها', quiz: 'اختبر نفسك' },
  en: { section: 'English', steps: 'How it works', complexity: 'Complexity', when: 'When to use', quiz: 'Check yourself' },
} as const;

/** Reads the full lesson text for one language, without rewriting any of it. */
export function parseFullLesson(source: string, lang: Lang): Lesson {
  const body = source.replace(/\r\n/g, '\n');
  const label = LABELS[lang];
  const section = body.split(/^## /m).find((part) => part.startsWith(label.section));
  const code = body.match(/```python\n([\s\S]*?)\n```/);
  if (!section || !code) throw new Error(`Lesson is missing its text or code (${lang})`);

  const blocks = section.split(/\n\s*\n/).map((block) => block.trim());
  const block = (name: string) => blocks.find((b) => b.startsWith(`**${name}:**`));
  const inline = (name: string) => block(name)?.slice(name.length + 5).trim() ?? null;
  const lines = (name: string) => block(name)?.split('\n').slice(1) ?? [];

  const steps = lines(label.steps).map((line) => line.replace(/^\d+\.\s*/, ''));
  const complexity = inline(label.complexity);
  const quiz = lines(label.quiz).map((line) => {
    const match = line.match(/^- (.+?[?؟])\s*(.+)$/);
    if (!match) throw new Error(`Bad quiz line (${lang}): ${line}`);
    return { question: match[1], answer: match[2] };
  });
  if (!steps.length || !complexity || !quiz.length) throw new Error(`Lesson is missing a section (${lang})`);

  const versus = blocks.map((b) => b.match(/^\*\*([^*]*(?:مقابل| vs )[^*]*):\*\*\s*(.+)$/)).find(Boolean);
  const compare = versus ? { title: versus[1], text: versus[2] } : null;

  return { compare, ...parseLesson(body, lang), steps, complexity, when: inline(label.when), quiz, code: code[1] };
}

/** Reads "A-B 4, A-C 2, ..." from the lesson's Visualization section. */
export function parseEdges(source: string): [string, string, number][] {
  const edges = [...source.matchAll(/\b([A-Z])-([A-Z]) (\d+)/g)].map(
    (m): [string, string, number] => [m[1], m[2], Number(m[3])],
  );
  if (!edges.length) throw new Error('Lesson has no graph edges');
  return edges;
}
