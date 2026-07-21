# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project state

This is a portfolio site freshly scaffolded with `create-next-app` (App Router) — currently just the default template (`app/page.tsx`, `app/layout.tsx`). No custom routes, components, tests, or CI exist yet.

## Stack

- Next.js 16.2.10 (App Router) — a version with API/convention differences from training data; see the AGENTS.md directive above before writing framework code
- React 19.2.4
- TypeScript, strict mode, path alias `@/*` → repo root
- Tailwind CSS v4 via `@tailwindcss/postcss` (no `tailwind.config.*` — v4 is CSS-first, configured in `app/globals.css`)
- ESLint 9 flat config (`eslint.config.mjs`), using `eslint-config-next`'s `core-web-vitals` and `typescript` rule sets

## Commands

```bash
npm run dev     # start dev server (localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

No test runner is configured in this repo yet.
