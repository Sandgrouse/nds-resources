# NDS Resources — Design Specification

**Date:** 2026-12-08
**Status:** Approved

## 1. Intent & Why

Nigeria launched the official **Nigerian Design System (NDS)** (`https://www.design.gov.ng/`) with foundational tokens, CSS, accessibility tests, and React/HTML/WordPress kits. However, many Nigerian Ministries, Departments, and Agencies (MDAs) still run slow, inaccessible, poorly structured websites (missing SSL, duplicated navigation menus, all-caps news tickers, buried citizen tasks, captcha popups, and vendor credits).

**NDS Resources** (`nds-resources`) is an open-source, community-driven developer resource hub that helps teams go from zero to compliant, citizen-first MDA websites quickly using the official NDS packages.

> **Disclaimer:** This is a community open-source project and is **not** affiliated with or endorsed by NITDA or the Federal Government of Nigeria.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals (Milestone 1)
1. **Live React Showcase Monorepo** (`apps/showcase`) deployable as a static site (Vercel / GitHub Pages) where anyone can preview templates and patterns live.
2. **Two real-world MDA homepage redesign templates:**
   - **Federal Ministry of Agriculture and Food Security (`fmafs-home`)** — data-led storytelling, impact figures over field photography, audience task grid, programmes, seed-to-market journey, news & events, leadership, agencies directory, FAQ, and office location.
   - **FCT Water Board (`fctwb-home`)** — task-first utility portal with 24/7 emergency banner, quick-task hero bar, 6 citizen tasks, water services, district supply status table/list, impact figures, news & water-saving tips, app promo, FAQ, and contact/office location.
3. **Reusable composed patterns** (`PageShell`, `HeroSection`, `ImpactFigures`, `TaskGrid`, `StorySteps`, `NewsList`, `FaqSection`, `LeadershipSection`, `OfficeLocation`) built strictly with NDS components and tokens.
4. **AI Agent Skill (`skills/nds-builder`)** backed by `@nigerian-design-system/component-spec` so coding agents produce compliant NDS pages out of the box.
5. **Curated Community Resource Directory** (`resources/resources.json` + generated `resources/README.md`) and contribution workflow (`CONTRIBUTING.md`, PR/issue templates, CI).

### Non-Goals (Not in Milestone 1)
- Additional full-page templates (e.g., multi-step citizen service flow, open data portal).
- `nds-auditor` migration/audit skill.
- Standalone starter boilerplates for Next.js or Astro.
- Backend services, CMS integration, or real payment processing (utility tasks link to demo stub pages).

### Anti-Goals
- **Never restyle NDS components:** Do not override `.nds-*` CSS rules. Custom sections use only NDS CSS custom properties (`--nds-color-*`, `--nds-spacing-*`, `--nds-typography-*`, `--nds-radius-*`).
- **Never ship heavy pages:** NDS targets low-bandwidth connections; avoid heavy 3D renders, unoptimized images, or unchunked bundles.
- **Never copy copyrighted reference imagery:** Reference images provided during design are inspiration only. All template imagery must be newly generated or freely licensed, credited in `CREDITS.md`.
- **Never fabricate official facts presented as real:** Missing leader names, addresses, or non-public statistics must be explicitly labelled as sample/placeholder data.

## 3. Approaches Considered

- **Option A — Showcase + Resource Monorepo (Chosen):** One live Vite + React showcase app previewing every template and pattern, paired with `/skills` and `/resources` in a single repository. Easy to share publicly, preview immediately, and accept PRs for new templates and community links.
- **Option B — Standalone Cloneable Templates:** Separate template folders without a unified live preview app. Rejected because it duplicates boilerplate and lacks a central showcase for sharing.

## 4. Architecture & Decisions

- **Stack:** Vite + React 19 + TypeScript + `react-router-dom`, using `@nigerian-design-system/react` (`^1.1.0`) and `@nigerian-design-system/styles` (`^1.2.0`).
- **Template isolation:** All ministry-specific copy, links, and data live in each template's `content.ts`. Components accept content via props. Templates are lazy-loaded per route (`React.lazy`).
- **Theming / Accent:** Official NDS components stay untouched. Template roots expose `--template-accent` and `--template-accent-strong` mapped from NDS tokens (green brand token for agriculture, blue/info token for water).
- **Photographic infographics (FMAFS):** The agriculture template includes three photoreal 3D-rendered infographic visuals (cut-out farmland pie, produce yield jars, seed-to-market soil cross-section) via the `PhotoInfographic` pattern. Generated images contain **no text, numbers, or labels**; all figures and labels render as positioned HTML callouts (`content.ts`) overlaid on desktop (keeping the image's aspect ratio without cropping) and collapsing to a readable grid below the image on mobile. Images are decorative (`alt=""`), while the heading and callout `<ul>` carry the accessible data, kept ≤ 120 KB at `1600w` WebP with an `800w` `srcSet` variant and `loading="lazy"`.
- **Accessibility & Low Bandwidth:**
  - Single `<h1>` per page; skip link (`href="#main-content"`) is the first focusable element.
  - WebP imagery: hero ≤ 180 KB at `1600w` (with `800w` `srcSet`), card images ≤ 60 KB at `800w`; every `<img>` includes `alt`, `width`, `height`, and `loading="lazy"` (hero uses `fetchpriority="high"`).
- **Placeholder Repo Config:** GitHub repository URL lives in one constant (`apps/showcase/src/site/config.ts`).
