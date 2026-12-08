# FCT Water Board (`fctwb-home`)

A task-first utility homepage template redesigning the Federal Capital Territory Water Board website using `@nigerian-design-system/react` and `@nigerian-design-system/styles`.

## What This Fixes vs. the Legacy Site

- Replaces duplicate top and secondary menus with one responsive `Header`.
- Elevates the 24/7 emergency burst-pipe hotline (`+234 805 971 0600`) into an official NDS site-wide announcement `Banner` with a `tel:` link.
- Surfaces the 6 core citizen tasks (online account, pay bill, validate account/RRR, consumption calculator, apply for meter, report leak) without math captcha popups or vendor credits.

## Sections Included

1. Official `PageShell` (skip link, official FGN banner, 24/7 emergency hotline `Banner`, responsive `Header`, blue accent tokens, `two-tone` footer)
2. `HeroSection` over Lower Usuma Dam aerial reservoir photography with quick-task search and action bar
3. `TaskGrid` (6 direct citizen tasks linking to stub pages)
4. Utility services grid (`Potable water`, `Water tanker`, `Water quality analysis`, `Water connection`, `Borehole regulation`, `Raw water`)
5. District supply status table with NDS `Badge` indicators (sample data) + OpenStreetMap Abuja link
6. `ImpactFigures` (sample service capacity metrics)
7. `NewsList` (sample notices) & `StorySteps` ("Save water at home")
8. Mobile app promo & board mission/vision overview
9. `FaqSection` & `OfficeLocation` (Area 3, Garki, Abuja; Mon–Fri 8 am–4 pm)

## How to Adapt

1. Edit `content.ts` to connect real billing/RRR endpoints, live district status data, and current board notices.
2. Replace `public/templates/fctwb-home/*.webp` with official FCT Water Board photography if needed.
