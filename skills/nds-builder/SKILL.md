---
name: nds-builder
description: Build Nigerian government (MDA) web pages with the official Nigerian Design System (NDS) — React kit, HTML or WordPress — following NDS markup, accessibility and low-bandwidth rules. Use when creating or editing a Nigerian ministry/agency site or any UI that must follow design.gov.ng.
---

# Nigerian Design System (NDS) Builder

Use this skill when building or redesigning Nigerian Ministry, Department, and Agency (MDA) websites or citizen services using the official Nigerian Design System (`https://www.design.gov.ng/`).

## 1. Install & Setup (React)

```bash
npm install @nigerian-design-system/react @nigerian-design-system/styles
```

Import the official styles **once** in your app entry (`src/main.tsx`) before any custom CSS:

```tsx
import '@nigerian-design-system/styles';
```

Copy the official Nigerian coat of arms (`/images/coat-of-arms.png`) to `public/images/coat-of-arms.png` so `Lockup` and `Footer` resolve it cleanly.

## 2. Mandatory Page Shell

Every federal MDA page MUST follow this landmark order:

1. **Skip link** as the **first focusable element**, targeting `#main-content`.
2. **Official government banner**: `<Banner type="official" />`.
3. **Optional site-wide announcement**: `<Banner type="site-wide" message="..." linkHref="..." linkText="..." />`.
4. **Header**: `<Header device={isMobile ? 'mobile' : 'desktop'} organisation={...} navigationItems={...} showSearch showReportGov />`.
   - **Critical:** `Header` does NOT switch automatically on viewport resize. You MUST toggle `device="mobile"` vs `"desktop"` using a media query (e.g. `(max-width: 1023px)`).
5. **Main landmark**: `<main id="main-content" tabIndex={-1}>` containing **exactly one `<h1>`**.
6. **Footer**: `<Footer layout="columns" size="xl" data={...} />` with agency contact info, legal links, and copyright.

See [references/page-shell.md](references/page-shell.md) for a complete copy-pasteable `PageShell` implementation.

## 3. Component Chooser

Read [references/components.md](references/components.md) for exact props and allowed values across all 38 official NDS components.

| User / Citizen Need | NDS Component or Repo Pattern |
|---|---|
| Official top bar or urgent hotline notice | `Banner` (`type="official"` or `type="site-wide"`) |
| Coat of arms + ministry/agency identity | `Lockup` (or via `Header` `organisation`) |
| Primary action or link styled as button | `Button` (`variant="primary" \| "secondary" \| "outline"`) |
| Task-first entry cards or programme cards | `Card` (`href` for clickable cards) |
| Key metrics with mandatory source line | `KeyFigures` (`ImpactFigures` pattern) |
| Photo-real 3D data visual with HTML callouts | `PhotoInfographic` pattern (text-free art + HTML `<ul>`) |
| Ordered step-by-step instructions | `StorySteps` pattern |
| Service status tags (`Normal`, `Maintenance`) | `Badge` (`variant="success" \| "warning" \| "error"`) |
| Inline notices or demo disclaimers | `Alert` (`status="info" \| "warning" \| "success" \| "error"`) |
| Multi-step citizen application flow | `Stepper` + `ErrorSummary` + form inputs |
| Searchable or tabular public datasets | `DataTable` + `Pagination` + `SearchField` |
| Frequently asked questions | `Accordion` (`FaqSection` pattern) |
| Leadership directory | `LeadershipSection` pattern (`.nds-meet-the-leadership` + `.nds-person-card`) |
| Physical address, hours, and directions | `ContactBlock` (`OfficeLocation` pattern) |
| Cookie consent | `CookieBanner` (`privacyHref` required) |

## 4. Non-Negotiable Rules

- **Never restyle `.nds-*` classes:** Do not override NDS component CSS rules. When building custom layout sections (heroes, grids, step lists, infographics), use **only** NDS design tokens (`--nds-color-*`, `--nds-spacing-*`, `--nds-typography-*`, `--nds-radius-*`, `--nds-border-width-*`).
- **Low bandwidth first:** Export photos as WebP (`hero <= 180 KB` at `1600w`, `infographics <= 120 KB` at `1600w`, `cards <= 60 KB` at `800w`). Always set explicit `width`, `height`, and `loading="lazy"` (except hero `fetchPriority="high"`). Lazy-load route pages.
- **No text baked into images:** Keep AI/3D visuals text-free and render numbers/labels as semantic HTML overlays (`PhotoInfographic`) that collapse to a grid on mobile.
- **Content standards:** Write in plain English and sentence case (never ALL-CAPS headlines). Put all ministry copy in a dedicated `content.ts` file and label non-public figures as sample data.
- **Avoid common MDA anti-patterns:** See [references/anti-patterns.md](references/anti-patterns.md) (fixes for news tickers, duplicate menus, captcha popups, missing SSL, and PDF-only info).

## 5. Verification Checklist Before Done

- [ ] Exactly one `<h1>` on the page; skip link (`href="#main-content"`) is the first focusable element.
- [ ] `Header` switches to `device="mobile"` below `1024px` and `ReportGov` link is visible.
- [ ] Zero custom overrides of `.nds-*` classes.
- [ ] All `<img>` elements have `width`, `height`, and `alt` (empty `alt=""` only for decorative imagery inside `aria-hidden` containers).
- [ ] `axe` accessibility check passes with zero violations.
- [ ] Mobile (`390px`) and desktop (`1440px`) viewports have zero horizontal overflow.
