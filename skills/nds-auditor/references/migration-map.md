# Legacy MDA UI to Nigerian Design System Migration Map

Use this mapping when replacing legacy ministry or agency UI blocks with official `@nigerian-design-system/react` components and `nds-resources` patterns.

| Legacy MDA Pattern | Official NDS Component or Repo Pattern | Migration Notes |
|---|---|---|
| Missing/broken official top strip & agency header | `<Banner type="official" />` + `PageShell` | Put skip link (`href="#main-content"`) first in DOM; wire Coat of Arms at `/images/coat-of-arms.png`. |
| Duplicate top bar + sidebar/hamburger menu | `<Header device={isMobile ? 'mobile' : 'desktop'} navigationItems={...} showSearch showReportGov />` | Consolidate into one `navigationItems` tree; toggle `device` with a `max-width: 1023px` media query. |
| Scrolling `<marquee>` news ticker or ALL-CAPS titles | `NewsList` (`Card` + `formatNigeriaDate`) | Switch headlines to sentence case and render semantic `<time dateTime="YYYY-MM-DD">`. |
| Heavy multi-slide hero carousel | `HeroSection` + `InfographicFigure` | Replace carousel slides with one clear headline, action buttons, and a `<= 180 KB` WebP image (`fetchPriority="high"`). |
| Math-equation captcha popup or bespoke raw inputs | `TextInput`, `Select`, `DateInput`, `FileUpload`, `ErrorSummary`, `Stepper` | Remove math captchas; place `<ErrorSummary>` above invalid forms and link directly to field IDs. |
| Buried citizen services / generic `"Learn More"` buttons | `TaskGrid` (`Card` with `href`) | Lead cards with citizen action verbs (*Pay water bill*, *Apply for a meter*, *Report a leak*). |
| Flyer/poster JPEG with baked-in stats & labels | `PhotoInfographic` | Strip baked text from artwork; pass callouts as structured HTML (`callouts[]`) so mobile users and screen readers read crisp text. |
| Unstyled KPI boxes without sources | `ImpactFigures` (`KeyFigures` + source caption) | Always include a `source` attribution line and date/sample notice. |
| Raw `<details>` blocks or PDF-only FAQ sheet | `FaqSection` (`Accordion`) | Convert core answers into searchable HTML accordion items paired with helpdesk contact guidance. |
| Empty boxes or plain bios for officials | `LeadershipSection` (`.nds-meet-the-leadership` + `.nds-person-card`) | Use the official `.nds-meet-the-leadership` contract and lazy-loaded square portraits (`alt` = official's name). |
| Plain paragraph of phones/emails in footer | `OfficeLocation` (`ContactBlock`) | Include structured `email`, `phones`, `addresses`, `openingHours`, and an OpenStreetMap directions link. |
| Dense unsearchable HTML tables or 10 MB PDFs | `DataTable` + `SearchField` + `Pagination` | Publish tabular data in searchable HTML with optional compressed PDF downloads labeled by file size. |
| Emergency hotline hidden in a subpage | `<Banner type="site-wide" message="..." linkHref="tel:..." linkText="..." />` | Place persistent 24/7 utility/emergency hotlines above the `<Header>`. |
| Third-party `"Designed by..."` vendor footer | `<Footer layout="columns" size="xl" data={...} />` | Replace agency credit with Coat of Arms lockup, official legal links (`Privacy`, `Accessibility`, `Cookie settings`), and government copyright. |
| No cookie consent notice | `<CookieBanner privacyHref="/privacy" />` | Wire accept/reject callbacks and link `privacyHref` to a real privacy notice route. |
