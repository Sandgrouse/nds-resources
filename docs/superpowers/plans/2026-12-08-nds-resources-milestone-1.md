# NDS Resources — Milestone 1 Implementation Plan

> **For agentic workers:** Executed natively task-by-task with verification and commits after each task.

**Goal:** Build the `nds-resources` open-source monorepo with a live React/Vite showcase app, reusable NDS-compliant patterns, two MDA homepage templates (`fmafs-home` and `fctwb-home`), the `nds-builder` agent skill, and a seeded community resources catalog.

**Architecture:** pnpm workspace monorepo with `apps/showcase` (Vite + React 19 + TypeScript + React Router) consuming `@nigerian-design-system/react` and `@nigerian-design-system/styles`, plus `skills/nds-builder` generated from `@nigerian-design-system/component-spec`, and `resources/` rendered via script.

**Tech Stack:** Node 24, pnpm 10, Vite, React 19, TypeScript, React Router v7, Vitest, Testing Library, `vitest-axe`, `sharp`, `@nigerian-design-system/*`.

**Spec:** `docs/superpowers/specs/2026-12-08-nds-resources-design.md`

## Global Constraints

- Never restyle NDS components (no overriding `.nds-*` rules). Custom sections use only NDS CSS variables (`--nds-color-*`, `--nds-spacing-*`, `--nds-typography-*`, `--nds-radius-*`), with `--template-accent` / `--template-accent-strong` on template roots.
- Low bandwidth: WebP images, hero ≤ 180 KB at `1600w` with `800w` `srcSet`, card images ≤ 60 KB at `800w`; every `<img>` has `alt`, `width`, `height`, `loading="lazy"` (hero `fetchpriority="high"`). Templates lazy-loaded per route.
- All ministry-specific text/data lives in each template's `content.ts`. Non-public statistics are labelled "Sample data" in the `source` line.
- Reference images in `~/Downloads/agric` and `~/Downloads/water` are inspiration only — never copy them into the repo.
- Exactly one `<h1>` per page; skip link first focusable element targeting `#main-content`.
- GitHub URL placeholder lives in one place: `apps/showcase/src/site/config.ts` (`REPO_URL`).
- MIT license ("NDS Resources contributors"); unofficial community project disclaimer in README and site footer.

## Review Focus

- Mobile viewport: `Header` must switch to `device="mobile"` below the breakpoint (Task 2 test).
- Keyboard users: skip link first focusable on every template, even with `TemplateFrame`'s bar (Task 5 test).
- Unknown slugs/tasks render `NotFound` instead of crashing (Task 5 test).
- Images: `alt`, `width`, `height` present to avoid CLS and broken accessibility (Tasks 6 & 7 tests).
- Real-world dates/phone numbers render correctly (`en-NG` dates, `tel:+234...`) (Tasks 3 & 7 tests).

## Tasks

1. **Task 1 — Repo + docs + showcase scaffold:** Git init, workspace config, spec & plan docs, Vite React-TS app in `apps/showcase`, NDS deps + Vitest/axe setup, coat of arms download, `vercel.json`, verify build, commit.
2. **Task 2 — Responsive header hook + `PageShell`:** `useMediaQuery`, `PageShell` with skip link, official/announcement `Banner`, responsive `Header`, `<main id="main-content">`, `Footer`, dismissible `CookieBanner`, unit + axe tests, commit.
3. **Task 3 — Content patterns:** `HeroSection`, `ImpactFigures`, `TaskGrid`, `StorySteps`, `NewsList`, `FaqSection`, `LeadershipSection`, `OfficeLocation`, token-only `patterns.css`, unit + axe tests, commit.
4. **Task 4 — Imagery:** Generate/source Nigerian-context agriculture and water photos, optimize to WebP (`1600w`/`800w`) within size budgets via `scripts/optimize-images.mjs`, document in `CREDITS.md`, commit.
5. **Task 5 — Template registry + showcase site:** `types.ts`, `registry.ts`, `App.tsx` routes, `GalleryHome`, `PatternsPage`, `TemplateFrame`, `ServiceStubPage`, `NotFound`, `config.ts`, tests for unknown routes, lazy loading, and skip-link focus order, commit.
6. **Task 6 — FMAFS template (`fmafs-home`):** `content.ts`, `Page.tsx`, `styles.css`, `README.md`, tests (single `h1`, sample data label, 4 `<time>` news items, image alts, axe), commit.
7. **Task 7 — FCT Water Board template (`fctwb-home`):** `content.ts`, `Page.tsx`, `styles.css`, `README.md`, tests (single `h1`, `tel:` emergency banner, 6 service task links, image alts, axe), commit.
8. **Task 8 — `nds-builder` agent skill:** `scripts/build-skill-references.mjs`, `skills/nds-builder/SKILL.md`, `references/components.md`, `references/page-shell.md`, `references/anti-patterns.md`, `skills/README.md`, verify 41 specs generated, commit.
9. **Task 9 — Resources catalog + repo docs + CI:** `resources/resources.json`, `scripts/render-resources.mjs`, `resources/README.md`, validation test, root `README.md`, `CONTRIBUTING.md`, GitHub templates & CI workflow, commit.
10. **Task 10 — Verification:** `pnpm typecheck && pnpm test && pnpm build`, inspect chunk sizes, run preview server + browser verification at 1440px and 390px across all routes, final commit and handoff report.
