# Federal Ministry of Agriculture and Food Security (`fmafs-home`)

A full-page homepage redesign template for Nigeria's Federal Ministry of Agriculture and Food Security (FMAFS), built on `@nigerian-design-system/react` and `@nigerian-design-system/styles`.

## What This Fixes vs. the Legacy Site

- Replaces auto-scrolling ALL-CAPS news tickers with a static, scannable `NewsList` using sentence case and `<time dateTime>`.
- Leads with data storytelling (`PhotoInfographic` + `ImpactFigures`) and audience-oriented citizen tasks (`TaskGrid`) instead of buried dropdown menus.
- Replaces generic "Learn More" programme blurbs with concrete citizen outcomes.

## Sections Included

1. Official `PageShell` (skip link, official FGN banner, responsive `Header`, green accent tokens, `columns` footer)
2. `HeroSection` (overlay on Nigerian maize farmer photography)
3. `PhotoInfographic`: Farmland at a glance (3D cut-out pie + HTML callouts)
4. `ImpactFigures`: Ministry reach and output (labelled sample data)
5. `TaskGrid`: Entry points for farmers, investors, researchers, and citizens
6. `PhotoInfographic`: What Nigeria grows (5 staple crop jars + HTML callouts)
7. Flagship programmes (National Fadama / NG-CARES, NPFS, National Food Security Council)
8. `PhotoInfographic`: From seed to market (5-stage soil cross-section + HTML callouts)
9. `NewsList` & recent events (48th National Council on Agriculture and Food Security)
10. `LeadershipSection` (labelled placeholders)
11. Agencies & parastatals directory
12. `FaqSection` & `OfficeLocation`

## How to Adapt

1. Edit `content.ts` to replace sample statistics, placeholder leadership names, and verify headquarters contact details before deploying.
2. Swap WebP files in `public/templates/fmafs-home/` with official agency photography.
3. Keep `accent="green"` on `PageShell` or adjust `--template-accent` tokens using NDS brand tokens.
