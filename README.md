# NDS Resources

Open-source templates, composed page patterns, AI agent skills, and community resources for the **Nigerian Design System** ([design.gov.ng](https://www.design.gov.ng/), launched 7 December 2026).

Nigerian ministries, departments, and agencies (MDAs) deserve fast, accessible, citizen-first websites — without duplicated menus, missing SSL, math-captcha popups, or all-caps news tickers. This repository gives developers and teams everything they need to go from zero to an NDS-compliant React site quickly.

> **Unofficial Community Project:** `nds-resources` is an independent open-source project and is **not** affiliated with or endorsed by NITDA or the Federal Government of Nigeria.

## What's Inside

- **Live Showcase App (`apps/showcase`)** — Preview templates, patterns, and demo service stubs in one Vite + React + TypeScript app:
  - **Federal Ministry of Agriculture and Food Security (`fmafs-home`)** — Data-led ministry homepage with photoreal 3D `PhotoInfographic` sections (text-free 3D renders paired with accessible HTML callouts), audience task cards, flagship programmes, news & events, leadership, agencies directory, FAQ, and office location.
  - **FCT Water Board (`fctwb-home`)** — Task-first utility portal with a 24/7 emergency hotline banner, hero search & quick-task bar, 6 citizen self-service entry points, utility service cards, district supply status table, water-saving tips, FAQ, and contact details.
- **Composed Patterns (`apps/showcase/src/patterns`)** — `PageShell`, `HeroSection`, `ImpactFigures`, `PhotoInfographic`, `TaskGrid`, `StorySteps`, `NewsList`, `FaqSection`, `LeadershipSection`, and `OfficeLocation`, built strictly with official `@nigerian-design-system/react` components and `@nigerian-design-system/tokens`.
- **AI Agent Skill (`skills/nds-builder`)** — Installable skill for Claude Code, Cursor, Codex, and Antigravity backed by all 38 official `@nigerian-design-system/component-spec` schemas.
- **Community Resource Directory (`resources/`)** — Curated index of official NDS packages, templates, skills, Figma kits, and developer tools (`resources/README.md`).

## Quick Start

Requirements: Node.js 24 (`nvm use`) and `pnpm` 10+.

```bash
pnpm install
pnpm dev
```

Run checks and build:

```bash
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

## Using a Template in Your Own App

1. Install the official NDS packages in your React 18/19 project:
   ```bash
   npm install @nigerian-design-system/react @nigerian-design-system/styles
   ```
2. Import `@nigerian-design-system/styles` once in your entry file (`main.tsx`) and copy `/images/coat-of-arms.png` into `public/images/coat-of-arms.png`.
3. Copy `apps/showcase/src/patterns/` and your chosen template folder (`apps/showcase/src/templates/fmafs-home` or `fctwb-home`) into your project.
4. Edit `content.ts` in the template folder to replace sample statistics, verify contact details, and swap in official agency photography in `public/templates/`.

## Contributing

Contributions are welcome — new MDA templates, composed patterns, framework ports, Figma kits, or AI skills. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT — © 2026 NDS Resources contributors.
