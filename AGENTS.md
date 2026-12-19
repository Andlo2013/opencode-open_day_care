<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project

- Next.js 16.5.2 (App Router) + React 19.3 + Tailwind 4 + TypeScript (strict). Early `open-daycare` scaffold; `README.md` is generic create-next-app boilerplate, not product spec.
- `app/` is the app entry (`layout.tsx`, `page.tsx`, `globals.css`). `layout.tsx` uses Next 16 typed props (`LayoutProps<"/">`) and Geist fonts; `globals.css` uses Tailwind v4 `@import "tailwindcss"` and `@theme inline` tokens.

## Commands

- `npm run dev` — Next dev server.
- `npm run build` — production build (`next build`).
- `npm run start` — serve production build.
- `npm run lint` — runs `eslint` (flat config: `eslint.config.mjs`, extends `eslint-config-next` core-web-vitals + TypeScript).
- No test script/framework is configured.

## Config quirks (source of truth: `next.config.ts` / `tsconfig.json`)

- `next.config.ts` enables `cacheComponents: true`, `partialPrefetching: true`, and `experimental.agentFeedback: true`.
- Tailwind v4 is wired via Turbopack rule (`*.css` -> `@tailwindcss/turbopack` loader); there is no `postcss.config.*` or `tailwind.config.*`.
- TS path alias: `@/*` maps to the repo root.

## Repo context

- `references/pantallas/*.dc.html` and `references/screenshots/*` are Spanish UI mockups/screenshots for the intended daycare product; use as design/flow reference, not runnable app code.
- `.agents/skills/` contains installed skills (`spec`, `spec-impl` from `Klerith/fernando-skills`; see `skills-lock.json`).
- No CI workflows are present.

## Tooling

- Playwright MCP is configured in `opencode.json`; save Playwright screenshots/artifacts under `.playwright-mcp/`.
- Use Context7 MCP for up-to-date Next.js/framework/library docs before relying on training knowledge.

## Spec Driven Development - Skills

- /spec Usaremos esta skill para crear las especificaciones
- /spec-impl Usaremos esta skill para hacer las implementaciones

## Reglas de codificación:

- Codigo limpio
- Nombres de clases, metodos, variables, funciones, etc en ingles.
