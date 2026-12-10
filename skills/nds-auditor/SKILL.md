---
name: nds-auditor
description: Use when auditing, grading, or migrating an existing Nigerian government (MDA) website, live URL, or legacy HTML/React codebase to the Nigerian Design System (design.gov.ng) — catches missing HTTPS, duplicate menus, ALL-CAPS news tickers, restyled .nds-* classes, missing skip links, broken mobile headers, heavy images, and WCAG contrast/axe failures.
---

# Nigerian Design System (NDS) Auditor & Migration Skill

Inspect the real HTML, CSS, HTTP headers, or React/HTML source files before reporting any defect. Never invent findings, and never override `.nds-*` component styles to mimic legacy vendor branding.

## Step 1: Run the Automated Scanner

Run the bundled zero-dependency scanner through `node` against a live URL, HTML file, or React/HTML source directory:

```bash
node scripts/audit-nds.mjs <url-or-file-or-dir>
node scripts/audit-nds.mjs <url-or-file-or-dir> --json
```

If auditing from this repository root, pass `skills/nds-auditor/scripts/audit-nds.mjs`. Exit code `1` means one or more **Blocker** defects exist.

## Step 2: Audit Across 7 NDS Compliance Pillars

Classify every verified issue using three severities: **Blocker** (security, accessibility, or broken core contract), **Major** (navigation, mobile layout, performance, or structural NDS violation), and **Minor** (editorial polish or secondary metadata).

| Pillar | What Must Hold True | Common Legacy Failures |
|---|---|---|
| **1. Security & Trust** | Valid HTTPS everywhere, zero `http://` mixed assets, `<Banner type="official" />`, Coat of Arms lockup, official copyright footer | Missing/expired SSL certificate, mixed HTTP scripts/images, `"Web Design Company"` vendor footer credit |
| **2. Page Shell & Landmarks** | `<a href="#main-content">` is the **first focusable element**, single `<main id="main-content" tabIndex={-1}>`, **exactly one `<h1>`**, `<Header device={isMobile ? 'mobile' : 'desktop'}>` switching below `1024px`, `ReportGov` link, official `<Footer>` | Missing skip link, multiple `<h1>` headings, desktop `Header` left fixed on mobile (`Header` never auto-switches on resize) |
| **3. NDS Markup & Token Integrity** | Official `@nigerian-design-system/react` + `@nigerian-design-system/styles` untouched; custom layout CSS uses only valid `@nigerian-design-system/tokens` variables (valid `--nds-spacing-*`: `0, 025, 050, 075, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000`) | Restyling `.nds-button`, `.nds-card`, `.nds-header`, `.nds-footer`, etc. with custom overrides or `!important`; nonexistent tokens like `--nds-spacing-350` |
| **4. Citizen-First IA** | Clear task entry points (`TaskGrid`), plain labels, accessible forms, HTML content for core services | Duplicate top/side menus, `<marquee>` scrolling news tickers, ALL-CAPS headlines, buried tasks under `"Learn More"`, math-equation captchas, PDF-only core info |
| **5. Low-Bandwidth Performance** | WebP images (`hero <= 180 KB` at `1600w`, `infographics <= 120 KB`, `cards <= 60 KB` at `800w`), explicit `width`/`height` and `loading="lazy"` (hero `fetchPriority="high"`), lazy-loaded routes | Multi-megabyte unoptimized PNG/JPG uploads, multi-slide auto-playing hero carousels, eager offscreen images |
| **6. Accessibility (WCAG 2.1 AA)** | Zero `axe` violations, verified colour contrast pairs, visible `--nds-color-border-focus` ring, meaningful `alt`, `<time dateTime>`, text-free visuals paired with HTML callouts (`PhotoInfographic`) | Missing `alt` attributes, text baked into promotional JPEGs, focus outlines removed (`outline: none`), low-contrast custom colours |
| **7. Content & Governance** | Plain English, sentence case, verified contacts/hours (`ContactBlock`), copy isolated in `content.ts`, sample/demo metrics labeled clearly | Placeholder `"Lorem ipsum"`, dead ministry phone lines, unverified statistics presented as live figures |

## Step 3: Audit Report Contract

Format every audit report in this exact structure:

1. **Summary Scorecard:** Checks passed vs total, plus exact counts of `Blocker`, `Major`, and `Minor` findings.
2. **Findings Table:** Columns `Severity | Pillar | Evidence (file:line, header, or selector) | NDS Replacement`.
3. **Phased Migration Plan:**
   - **Phase 1 — Blockers & PageShell:** Fix TLS/HTTPS, replace chrome with `PageShell` (skip link, official `Banner`, responsive `Header`, `Footer`).
   - **Phase 2 — Component Replacements:** Swap bespoke widgets for official `@nigerian-design-system/react` components and composed patterns (see [references/migration-map.md](references/migration-map.md)).
   - **Phase 3 — Bandwidth & Content:** Convert media to WebP within size budgets, replace tickers/flyer JPEGs with semantic HTML, extract copy to `content.ts`.
   - **Phase 4 — Automated Verification:** Run `@nigerian-design-system/a11y-tests` and `audit-nds.mjs` cleanly.

## Step 4: Incremental Migration Workflow

1. Install `@nigerian-design-system/react`, `@nigerian-design-system/styles`, and dev dependency `@nigerian-design-system/a11y-tests`.
2. Import `@nigerian-design-system/styles` once in your entry file and copy `coat-of-arms.png` to `public/images/coat-of-arms.png`.
3. Wrap routes in `PageShell` first so every page shares valid landmarks and responsive navigation.
4. Replace legacy sections incrementally using [references/migration-map.md](references/migration-map.md). Delete legacy CSS overrides instead of layering fixes on top.

## Step 5: Mandatory Verification with `@nigerian-design-system/a11y-tests`

Never declare a migration compliant from visual inspection alone. Run `checkRendered`, `runContrastCheck`, the official `nds-contrast` binary, and `audit-nds.mjs`:

```ts
import { readFileSync } from 'node:fs';
import {
  checkRendered,
  loadDefaultPairs,
  runContrastCheck,
} from '@nigerian-design-system/a11y-tests';

const renderedHtml = readFileSync('dist/index.html', 'utf8');
const axeResult = await checkRendered(renderedHtml);
if (!axeResult.ok) {
  throw new Error(`Axe violations: ${JSON.stringify(axeResult.violations, null, 2)}`);
}

const tokensJson = JSON.parse(
  readFileSync('node_modules/@nigerian-design-system/tokens/dist/tokens.json', 'utf8'),
);
const contrastResult = runContrastCheck(tokensJson, loadDefaultPairs());
if (!contrastResult.ok) {
  throw new Error(`Contrast failures:\n${contrastResult.failures.join('\n')}`);
}
```

Run the CLI checks:

```bash
npx nds-contrast
node scripts/audit-nds.mjs src
```

## Red Flags & Rationalizations to Reject

| Excuse | Reality |
|---|---|
| "The ministry wants to keep its scrolling news ticker." | Tickers fail keyboard and screen-reader accessibility. Use `NewsList` (`Card` + `<time dateTime>`). |
| "I'll override `.nds-button` with `!important` to match old agency colours." | Overrides break token contrast guarantees and future package upgrades. Keep `.nds-*` untouched. |
| "HTTPS is ops' job, so leave it out of the UI audit." | Missing or expired TLS on `.gov.ng` blocks citizen trust before the DOM renders. Log it as a **Blocker**. |
| "Colours look fine on my monitor; no need to run `a11y-tests`." | Visual checks miss WCAG contrast math and ARIA errors. Run `checkRendered` and `runContrastCheck`. |
| "Desktop looks great, so `<Header>` doesn't need `device=`." | NDS `Header` does not auto-switch on resize. Toggle `device="mobile"` below `1024px`. |
