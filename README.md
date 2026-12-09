# NDS Resources

Open-source templates, composed page patterns, AI agent skills, and community resources for the **Nigerian Design System** ([design.gov.ng](https://www.design.gov.ng/), launched 7 December 2026).

**[Live Showcase & Demo →](https://sandgrouse.github.io/nds-resources/)**

Nigerian ministries, departments, and agencies (MDAs) deserve fast, accessible, citizen-first websites — without duplicated menus, missing SSL, math-captcha popups, or all-caps news tickers. This repository gives developers and teams everything they need to go from zero to an NDS-compliant React site quickly.

> **Unofficial Community Project:** `nds-resources` is an independent open-source project and is **not** affiliated with or endorsed by NITDA or the Federal Government of Nigeria.

## What's Inside

- **Live Showcase App (`apps/showcase`)** — Preview templates, patterns, AI skills, proposed MDA icons, and demo service stubs in one Vite + React + TypeScript app:
  - **Federal Ministry of Agriculture and Food Security (`fmafs-home`)** — Data-led ministry homepage featuring hyper-realistic 3D `PhotoInfographic` sections (text-free 3D diorama renders paired with accessible HTML callouts), 3D mini-diorama impact indicators, audience task cards, flagship programmes, news & events, leadership, agencies directory, FAQ, and office location.
  - **FCT Water Board (`fctwb-home`)** — Task-first utility portal featuring a 3D Lower Usuma Dam hero infographic, 24/7 emergency hotline banner, interactive citizen utility desk (Water Consumption Calculator, Apply for a Water Meter, Validate Account/RRR, Report a Leak / Share Ideas), a 5-stage *"From Lower Usuma Dam to your tap"* 3D infographic, utility service cards, district supply status table, dedicated mobile app showcase, About/Vision/Mission statements, leadership, water-saving tips, FAQ, and contact details.
- **Composed Patterns (`apps/showcase/src/patterns`)** — `PageShell`, `HeroSection`, `ImpactFigures`, `PhotoInfographic`, `TaskGrid`, `StorySteps`, `NewsList`, `FaqSection`, `LeadershipSection`, and `OfficeLocation`, built strictly with official `@nigerian-design-system/react` components and `@nigerian-design-system/tokens`.
- **AI Agent Skill (`skills/nds-builder`)** — Installable skill for Claude Code, Cursor, Codex, and Antigravity backed by all 38 official `@nigerian-design-system/component-spec` schemas.
- **Community Resource Directory & Missing MDA Icons (`resources/`)** — Curated index of official NDS packages, community templates, Figma kits, AI skills ([`resources/README.md`](resources/README.md)), plus 24 proposed Phosphor Fill MDA icons ([`resources/missing-icons.md`](resources/missing-icons.md)).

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
