# Contributing to NDS Resources

Thank you for helping Nigerian ministries, departments, and agencies (MDAs) adopt the official [Nigerian Design System](https://www.design.gov.ng/) faster.

> **Note:** This repository is a community open-source project and is not affiliated with NITDA or the Federal Government of Nigeria.

## Ground Rules

1. **Never restyle NDS components.** Do not override `.nds-*` rules in CSS. Style custom page sections using only official NDS CSS tokens (`--nds-color-*`, `--nds-spacing-*`, `--nds-typography-*`, `--nds-radius-*`).
2. **Keep pages fast and low-bandwidth.** Optimize photos as WebP (`hero <= 180 KB` at `1600w`, `infographics <= 120 KB` at `1600w`, `cards <= 60 KB` at `800w`). Every `<img>` must set `width`, `height`, `alt`, and `loading="lazy"` (except the hero, which uses `fetchPriority="high"`).
3. **Accessibility first.** Exactly one `<h1>` per page, skip link targeting `#main-content`, valid `<time dateTime>` values, and zero `axe` violations.
4. **Honest content.** Put all agency copy in `content.ts`, write headlines in sentence case, and clearly label any non-public statistics or sample news as sample data. Never copy copyrighted photos into the repo.

## Adding a Template

Create a new folder under `apps/showcase/src/templates/<slug>/` with:

- `content.ts` — typed `shell`, `services`, and page content data
- `Page.tsx` — default-exported lazy-loadable React component wrapping `PageShell`
- `styles.css` — optional token-only template styles (optional)
- `README.md` — what the template covers, sections included, and how to adapt it

Then:
1. Register the template in `apps/showcase/src/templates/registry.ts`.
2. Add optimized WebP assets in `apps/showcase/public/templates/<slug>/` and credit them in `apps/showcase/public/templates/CREDITS.md`.
3. Add a Vitest + `vitest-axe` test in `apps/showcase/src/templates/__tests__/<slug>.test.tsx`.
4. Run `pnpm typecheck && pnpm test && pnpm lint && pnpm build`.

## Adding a Pattern

1. Add a pure presentational component under `apps/showcase/src/patterns/`.
2. Export it and its prop types from `apps/showcase/src/patterns/index.ts`.
3. Add token-only styles to `apps/showcase/src/patterns/patterns.css`.
4. Add a demo in `apps/showcase/src/site/PatternsPage.tsx` and unit + axe tests in `apps/showcase/src/patterns/__tests__/`.

## Adding a Community Resource (Figma kit, Port, Tool, Template, Article)

1. Add an entry to `resources/resources.json` with `name`, `type`, `url` (`https://...`), `author`, `license`, and `description`.
2. Run `pnpm resources:render` to update `resources/README.md`.
3. Run `pnpm test` to verify schema validation passes.

## Adding or Updating Agent Skills

Skills live under `skills/<skill-name>/` with a `SKILL.md` file. If updating `nds-builder` after a new `@nigerian-design-system/component-spec` release, run `pnpm skills:build`.
