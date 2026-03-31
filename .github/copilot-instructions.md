# Copilot Instructions

## ⚠️ This is NOT the Next.js you know

This project uses **Next.js 16.2.1** with **React 19.2.4** — APIs, conventions, and file structure may differ from your training data. Before writing any Next.js-specific code, read the relevant guide in:

```
node_modules/next/dist/docs/
```

Heed any deprecation notices encountered in these docs.

---

## Project

**DevStash** — a developer knowledge hub for snippets, commands, prompts, notes, files, images, links, and custom types.

### Context Files

Read these for full project context before making non-trivial changes:

- `context/project-overview.md`
- `context/coding-standards.md`
- `context/ai-interaction.md`
- `context/current-feature.md`

---

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test suite is configured.

## Stack

- **Next.js 16.2.1** — App Router (`app/` directory)
- **React 19.2.4**
- **TypeScript 5** — strict mode enabled
- **Tailwind CSS 4** — configured via PostCSS (`postcss.config.mjs`), not a config file

## Architecture

App Router convention applies. All routes live under `app/`:

- `app/layout.tsx` — root layout (wraps all pages)
- `app/page.tsx` — home page (`/`)
- `app/globals.css` — global styles (imported in layout)

New routes are added by creating `page.tsx` files in subdirectories under `app/`. Shared UI goes in a `components/` directory (create at repo root, import via `@/components/...`).

## Key Conventions

**Path aliases**: Use `@/` for absolute imports from the repo root (configured in `tsconfig.json`).

```ts
import { Button } from "@/components/Button";
```

**Tailwind CSS 4**: No `tailwind.config.*` file — configuration is done in CSS using `@theme` and `@import "tailwindcss"` directives. Do not create a `tailwind.config.js`.

**TypeScript**: `isolatedModules` is enabled; every file must be a module (use `export {}`  in files with no natural exports if needed).

**Server vs Client components**: Next.js App Router defaults to Server Components. Add `"use client"` only when using browser APIs, event handlers, or React hooks (`useState`, `useEffect`, etc.).
