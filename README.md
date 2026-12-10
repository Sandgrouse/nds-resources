<div align="center">
  <img src="apps/showcase/public/images/coat-of-arms.png" alt="Nigerian Coat of Arms" width="76" />
  <h1>NDS Resources</h1>
  <p>Open-source React templates, composed patterns, and AI agent skills for the <a href="https://www.design.gov.ng/">Nigerian Design System</a> (<code>design.gov.ng</code>).</p>

  <p>
    <a href="https://sandgrouse.github.io/nds-resources/"><img src="https://img.shields.io/badge/Live_Showcase-GitHub_Pages-006837?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Showcase on GitHub Pages" /></a>
    <a href="https://github.com/Sandgrouse/nds-resources/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Sandgrouse/nds-resources/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI" alt="CI status" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-1a1d1f?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-7-1a1d1f?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript 7" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-1a1d1f?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite 8" /></a>
    <a href="https://gsap.com/"><img src="https://img.shields.io/badge/GSAP-ScrollTrigger-1a1d1f?style=for-the-badge&logo=greensock&logoColor=88CE02" alt="GSAP ScrollTrigger" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-006837?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="MIT License" /></a>
  </p>

  <br />
  <a href="https://sandgrouse.github.io/nds-resources/">
    <img src="docs/images/readme/showcase-home.png" alt="NDS Resources live showcase homepage" width="100%" />
  </a>
</div>

> [!NOTE]
> `nds-resources` is an independent open-source community project. It is not affiliated with or endorsed by NITDA or the Federal Government of Nigeria.

## Live Showcase

Preview templates, composed patterns, agent skill docs, and citizen service stubs on the [live GitHub Pages showcase](https://sandgrouse.github.io/nds-resources/).

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://sandgrouse.github.io/nds-resources/templates/fmafs-home">
        <img src="docs/images/readme/template-fmafs.png" alt="Federal Ministry of Agriculture and Food Security template preview" width="100%" />
      </a>
      <br />
      <strong><a href="https://sandgrouse.github.io/nds-resources/templates/fmafs-home">Federal Ministry of Agriculture &amp; Food Security</a></strong> · <a href="apps/showcase/src/templates/fmafs-home">Source</a>
      <br />
      Data-led ministry homepage with 3D farmland infographics, audience task cards, flagship programmes, news, and leadership.
    </td>
    <td width="50%" valign="top">
      <a href="https://sandgrouse.github.io/nds-resources/templates/fctwb-home">
        <img src="docs/images/readme/template-fctwb.png" alt="FCT Water Board template preview" width="100%" />
      </a>
      <br />
      <strong><a href="https://sandgrouse.github.io/nds-resources/templates/fctwb-home">FCT Water Board</a></strong> · <a href="apps/showcase/src/templates/fctwb-home">Source</a>
      <br />
      Task-first utility portal with a 24/7 emergency banner, Lower Usuma Dam hero, supply table, and mobile app showcase.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://sandgrouse.github.io/nds-resources/templates/fctwb-home#self-service">
        <img src="docs/images/readme/fctwb-workbench.png" alt="FCT Water Board interactive utility desk preview" width="100%" />
      </a>
      <br />
      <strong><a href="https://sandgrouse.github.io/nds-resources/templates/fctwb-home#self-service">Interactive Citizen Utility Desk</a></strong>
      <br />
      Tabbed self-service desk for water consumption estimates, meter requests, account and RRR validation, and leak reports.
    </td>
    <td width="50%" valign="top">
      <a href="https://sandgrouse.github.io/nds-resources/resources">
        <img src="docs/images/readme/showcase-resources.png" alt="Community resource directory and missing MDA icons page" width="100%" />
      </a>
      <br />
      <strong><a href="https://sandgrouse.github.io/nds-resources/resources">Community Directory &amp; Missing MDA Icons</a></strong>
      <br />
      Searchable directory of 18 official and community resources marked with Coat of Arms badges, plus 24 proposed MDA icons.
    </td>
  </tr>
</table>

## Composed Patterns

Browse every section in the [live pattern library](https://sandgrouse.github.io/nds-resources/patterns) or copy the components from [`apps/showcase/src/patterns`](apps/showcase/src/patterns), built from `@nigerian-design-system/react` and `@nigerian-design-system/tokens`.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/PageShell.tsx">
        <img src="docs/images/readme/pattern-page-shell.png" alt="PageShell pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/PageShell.tsx">PageShell</a></strong>
      <br />
      Wraps the official NDS top bar, emergency banner, agency header, mobile navigation drawer, cookie banner, and footer.
    </td>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/HeroSection.tsx">
        <img src="docs/images/readme/pattern-hero-section.png" alt="HeroSection pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/HeroSection.tsx">HeroSection</a></strong>
      <br />
      Splits headline copy, optional stat callout, and action buttons beside photography, an infographic, or a task-search form.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/ImpactFigures.tsx">
        <img src="docs/images/readme/pattern-impact-figures.png" alt="ImpactFigures pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/ImpactFigures.tsx">ImpactFigures</a></strong>
      <br />
      Renders NDS KeyFigures or two-column stat cards paired with 3D mini-infographic renders and source notes.
    </td>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/PhotoInfographic.tsx">
        <img src="docs/images/readme/pattern-photo-infographic.png" alt="PhotoInfographic pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/PhotoInfographic.tsx">PhotoInfographic</a></strong>
      <br />
      Pairs text-free 3D imagery with semantic HTML callout pins that collapse into a readable grid on narrow screens.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/TaskGrid.tsx">
        <img src="docs/images/readme/pattern-task-grid.png" alt="TaskGrid pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/TaskGrid.tsx">TaskGrid</a></strong>
      <br />
      Displays citizen entry tasks in 2-, 3-, or 4-column NDS Card grids with icons or photos.
    </td>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/StorySteps.tsx">
        <img src="docs/images/readme/pattern-story-steps.png" alt="StorySteps pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/StorySteps.tsx">StorySteps</a></strong>
      <br />
      Numbers ordered guidance steps across columns on desktop and stacks them cleanly on mobile viewports.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/NewsList.tsx">
        <img src="docs/images/readme/pattern-news-list.png" alt="NewsList pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/NewsList.tsx">NewsList</a></strong>
      <br />
      Formats ministry updates, press releases, and water advisories with Nigeria-formatted dates, categories, and photography.
    </td>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/LeadershipSection.tsx">
        <img src="docs/images/readme/pattern-leadership-section.png" alt="LeadershipSection pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/LeadershipSection.tsx">LeadershipSection</a></strong>
      <br />
      Uses the official NDS leadership grid and person-card markup contracts for ministry and board officials.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/FaqSection.tsx">
        <img src="docs/images/readme/pattern-faq-section.png" alt="FaqSection pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/FaqSection.tsx">FaqSection</a></strong>
      <br />
      Combines a sticky left help prompt with the official accessible NDS Accordion component on the right.
    </td>
    <td width="50%" valign="top">
      <a href="apps/showcase/src/patterns/OfficeLocation.tsx">
        <img src="docs/images/readme/pattern-office-location.png" alt="OfficeLocation pattern screenshot" width="100%" />
      </a>
      <br />
      <strong><a href="apps/showcase/src/patterns/OfficeLocation.tsx">OfficeLocation</a></strong>
      <br />
      Presents email, phone numbers, regional addresses, opening hours, and an OpenStreetMap directions link.
    </td>
  </tr>
</table>

## AI Agent Skills &amp; `llms.txt`

<p>
  <img src="https://img.shields.io/badge/Claude_Code-Skill-1a1d1f?style=for-the-badge&logo=claude&logoColor=D97757" alt="Claude Code" />
  <img src="https://img.shields.io/badge/Cursor-Skill-1a1d1f?style=for-the-badge&logo=cursor&logoColor=white" alt="Cursor" />
  <img src="https://img.shields.io/badge/Codex-Skill-1a1d1f?style=for-the-badge&logo=gnubash&logoColor=white" alt="Codex" />
  <img src="https://img.shields.io/badge/Antigravity-Skill-1a1d1f?style=for-the-badge&logo=google&logoColor=4285F4" alt="Antigravity" />
</p>

- **[`nds-builder`](skills/nds-builder)** ([live guide](https://sandgrouse.github.io/nds-resources/skills/nds-builder)): Teaches coding agents to scaffold MDA websites using all 38 official `@nigerian-design-system/component-spec` schemas without altering `.nds-*` styles.
- **[`nds-auditor`](skills/nds-auditor)** ([live guide](https://sandgrouse.github.io/nds-resources/skills/nds-auditor)): Audits live MDA URLs or codebases with [`audit-nds.mjs`](skills/nds-auditor/scripts/audit-nds.mjs), maps legacy components to NDS, and verifies fixes with `@nigerian-design-system/a11y-tests`.
- **[`llms.txt`](https://sandgrouse.github.io/nds-resources/llms.txt)** &amp; **[`llms-full.txt`](https://sandgrouse.github.io/nds-resources/llms-full.txt)**: Generated `llmstxt.org` index and single-file spec bundle covering CSS tokens, all 38 components, patterns, and audit rules ([root copy](llms.txt)).

## Community Resources & Missing Icons

<p>
  <a href="resources/README.md"><img src="https://img.shields.io/badge/Figma_Community-NDS_Kit-1a1d1f?style=for-the-badge&logo=figma&logoColor=F24E1E" alt="Figma Community kit" /></a>
  <a href="https://github.com/nds-ng/nigerian-design-standards"><img src="https://img.shields.io/badge/nds--ng-Official_Monorepo-006837?style=for-the-badge&logo=github&logoColor=white" alt="Official nds-ng GitHub" /></a>
  <a href="https://www.npmjs.com/org/nigerian-design-system"><img src="https://img.shields.io/badge/npm-@nigerian--design--system-1a1d1f?style=for-the-badge&logo=npm&logoColor=CB3837" alt="npm official packages" /></a>
</p>

- **[Community Resource Directory (`resources/README.md`)](resources/README.md)**: Index of official NITDA and `nds-ng` packages, community templates, the Figma Community design file, and open-source AI skills.
- **[Proposed Missing MDA Icons (`resources/missing-icons.md`)](resources/missing-icons.md)**: Specification of 24 Phosphor Fill icons needed for Nigerian public-sector portals beyond the default sprite.

## Getting Started

Requirements: Node.js 24 (see [`.nvmrc`](.nvmrc)) and `pnpm` 10+.

```bash
pnpm install
pnpm dev
```

Verify types, accessibility tests, lint rules, and the production build:

```bash
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

## Use a Template in Your App

1. Install `@nigerian-design-system/react` and `@nigerian-design-system/styles` in your React 18 or 19 project.
2. Import `@nigerian-design-system/styles` in your entry file (`main.tsx`) and copy `apps/showcase/public/images/coat-of-arms.png` to `public/images/coat-of-arms.png`.
3. Copy [`apps/showcase/src/patterns`](apps/showcase/src/patterns) and a template folder (`fmafs-home` or `fctwb-home`) into your source directory.
4. Edit `content.ts` in your template folder with verified agency copy, statistics, contacts, and images in `public/templates/`.

## Contributing

Contributions are welcome for new MDA templates, composed patterns, Figma kits, framework ports, and AI skills. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT. Copyright 2026 NDS Resources contributors. See [LICENSE](LICENSE).
