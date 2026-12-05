# Project: CS & Data Engineering Lessons (yousef.click/learn)

## Goal
Bilingual (Arabic + English) static site that explains CS and data engineering
fundamentals with theory, code and step-by-step interactive visualizations.
It is a CV project for recruiters, a personal reference, and quick interview prep.
The approved site plan is `PLAN.md`; follow it and ask before changing it.

## Stack
- Astro (static output), Markdown content read at build time, TypeScript
- No UI framework unless clearly needed; visualizations in SVG + vanilla TS
- Deploy: GitHub Pages via GitHub Actions, base path `/learn`
- Check current Astro docs before configuring i18n, content collections and deploy

## Languages
- Routes: `/learn/ar/...` and `/learn/en/...`
- Arabic pages: `dir="rtl"`; code blocks and graphs stay LTR
- Language switcher keeps the reader on the same lesson
- hreflang + canonical on every page

## Structure
- Tracks: algorithms, data-engineering, sql, python, system-design;
  plus Interview prep and Glossary pages built from the lessons.
- `content/curriculum.yaml` is the only index: tracks, units, lesson order, level,
  prerequisites, status (`published` or `planned`). Pages read it; never hard-code lesson lists.
- One folder per lesson: `content/<track>/<lesson>/` with `ar.md`, `en.md`,
  the Python file, `test_<name>.py`, and optional `visualization.md`.
- URLs: `/learn/<lang>/<track>/<lesson>/`. Units are not part of URLs.

## Lesson template (same order for every lesson)
1. In short: 3-5 simple bullets with complexity (plain W3Schools-like style)
2. Idea (plain-language analogy)
3. Key terms (linked to the glossary)
4. How it works (steps)
5. Visualization and code. Interactive lessons: play, pause, step forward/back, reset,
   Python line highlighted in sync. Concept lessons: static diagram or comparison table.
6. Complexity
7. When to use / when not to
8. Common mistakes
9. Check yourself (2-4 questions, answers hidden)
10. References (approved by Yousef; never add an unverified source)

## Content rules
- Source of truth: files in `content/`. Do not rewrite explanations or change code
  without asking; report suspected errors instead.
- Claude drafts new lessons in both languages; Yousef reviews and approves before publishing.
- A lesson is published only when both Arabic and English are complete.
- Each visualization is generated from a list of steps produced by the algorithm,
  not hand-animated. Test the steps against the results stated in the lesson.
- Each lesson's Python file has a test that runs the real code; it runs in CI before deploy.

## Quality
- Mobile first, light/dark, keyboard accessible, respects reduced motion
- SEO: unique title/description per language, sitemap, JSON-LD (LearningResource)
- Code and commit messages in English

## Visual identity (match yousef.click)
Reference: https://github.com/yousefshm/Yousef-portfolio
(`tailwind.config.js`, `src/tailwind-input.css`, `index.html`). Read it before styling.

Note: that repo remaps Tailwind names: `sky-*` is amber and `slate-*` (300/400/800/900)
is neutral gray. In this project use semantic tokens (accent, bg, surface, text, muted).

- Background `#171717`, surface `#262626`, text `#d4d4d4`, muted `#a3a3a3`
- Accent `#fcd34d`, `#fbbf24`, `#f59e0b`
- Fonts: Space Grotesk (headings), Inter (body); for Arabic: IBM Plex Sans Arabic;
  a monospace font for code
- Signature elements: asymmetric cards (radius 1.5rem .25rem), skewed buttons,
  subtle amber grid background, left-accent tags (mirror to the right in RTL)

Adapt for reading (calmer than the portfolio):
- No floating or looping decorative animations on lesson pages
- Body text at least 16px; labels at least 12px; check WCAG AA contrast
- Glass and glow effects sparingly, never behind code or long text
- Dark is the default; light theme uses a darker amber for readable contrast
- Visualization states: comparing = amber, swapping = rose, done = emerald,
  and never rely on color alone
