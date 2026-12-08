# MDA Anti-Patterns to Avoid

These anti-patterns were observed directly on live Nigerian ministry and agency websites (such as legacy FMAFS and FCT Water Board sites) and are fixed by the templates in `nds-resources`.

## 1. Duplicate Navigation Menus
- **Anti-pattern:** Rendering both a top strip menu and a secondary hamburger/bar menu with repeated links (seen on legacy FCTWB).
- **NDS fix:** Use a single `<Header>` with `navigationItems` and switch `device="mobile"` below `1024px`.

## 2. Auto-Scrolling News Tickers & ALL-CAPS Headlines
- **Anti-pattern:** Repeating press release titles inside a moving marquee/ticker in `ALL CAPS` (seen on legacy FMAFS). Tickers are inaccessible to keyboard and screen-reader users and hard to scan.
- **NDS fix:** Render static `Card` grids (`NewsList` pattern) with sentence-case titles, ISO `<time dateTime>` tags, and concise summaries.

## 3. Buried Citizen Tasks & Generic "Learn More" Links
- **Anti-pattern:** Hiding top citizen tasks (pay bill, report a leak, validate RRR, apply for farmer support) inside deep dropdowns or generic "Learn More" buttons.
- **NDS fix:** Lead with a `TaskGrid` right after the hero or impact overview, using clear action verbs (*Pay your water bill*, *Report a leakage*, *Find farmer input support*).

## 4. Math Captcha Popups & Broken External Links
- **Anti-pattern:** Blocking basic forms with math-equation popups (`6 + 3 = ?`) or serving pages over HTTP with missing/expired SSL certificates.
- **NDS fix:** Enforce HTTPS everywhere, use accessible NDS form components (`TextInput`, `ErrorSummary`), and never invent custom captcha barriers.

## 5. PDF-Only Information & Uncompressed Hero Carousels
- **Anti-pattern:** Uploading multi-megabyte scanned PDFs or multi-slide image carousels where mobile visitors on 3G/4G pay heavy data costs.
- **NDS fix:** Put key information in semantic HTML (`FaqSection`, `ContactBlock`, `KeyFigures`), optimize hero images to WebP `<= 180 KB` (`1600w`), and omit carousels.

## 6. Vendor Credits & Unofficial Footer Branding
- **Anti-pattern:** Putting `"Web Design Company in Abuja"` credits in the official footer instead of government contact and legal links.
- **NDS fix:** Use `<Footer>` with official agency identity, contact details, legal links (`Privacy`, `Accessibility`, `Cookie settings`), and clear copyright.
