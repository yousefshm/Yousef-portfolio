# Project: CS & Data Engineering Lessons (yousef.click/learn)

## Goal
Bilingual (Arabic + English) static site that explains CS and data engineering
fundamentals with theory, code and step-by-step interactive visualizations.

## Stack
- Astro (static output), Markdown/MDX content collections, TypeScript
- No UI framework unless clearly needed; visualizations in SVG + vanilla TS
- Deploy: GitHub Pages via GitHub Actions, base path `/learn`
- Check current Astro docs before configuring i18n, content collections and deploy

## Languages
- Routes: `/learn/ar/...` and `/learn/en/...`
- Arabic pages: `dir="rtl"`; code blocks and graphs stay LTR
- Language switcher keeps the reader on the same lesson
- hreflang + canonical on every page

## Lesson template (same order for every lesson)
1. Idea (plain-language analogy)
2. How it works (steps)
3. Interactive visualization: play, pause, step forward, step back, reset
4. Python code, current line highlighted in sync with the visualization
5. Complexity
6. When to use / when not to
7. Check yourself (2-3 questions, answers hidden)

## Content rules
- Source of truth: files in `content/`. Do not rewrite explanations or change code
  without asking; report suspected errors instead.
- Each visualization is generated from a list of steps produced by the algorithm,
  not hand-animated. Add a test that checks the expected result in each lesson file.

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
