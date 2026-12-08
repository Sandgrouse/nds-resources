# Mandatory NDS Page Shell

Every Nigerian MDA website built with `@nigerian-design-system/react` should wrap its pages in a consistent shell:

1. Skip link (`href="#main-content"`) as the first focusable element
2. `<Banner type="official" />`
3. Optional `<Banner type="site-wide" />` for urgent service alerts (e.g. 24/7 utility hotlines)
4. Responsive `<Header />` toggling `device="mobile"` vs `"desktop"` via a media query
5. `<main id="main-content" tabIndex={-1}>`
6. `<Footer size="xl" />`
7. Optional dismissible `<CookieBanner privacyHref="..." />`

## Minimal React Example

```tsx
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  Banner,
  CookieBanner,
  Footer,
  Header,
  type FooterData,
  type HeaderNavigationItem,
  type HeaderOrganisation,
} from '@nigerian-design-system/react';

function useIsMobile(query = '(max-width: 1023px)') {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', cb);
      return () => mql.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function PageShell({
  organisation,
  navigationItems,
  footer,
  children,
}: {
  organisation: HeaderOrganisation;
  navigationItems: HeaderNavigationItem[];
  footer: FooterData;
  children: ReactNode;
}) {
  const isMobile = useIsMobile();
  const [cookieDismissed, setCookieDismissed] = useState(false);

  return (
    <div>
      <a className="nds-patterns-skip-link" href="#main-content">
        Skip to main content
      </a>
      <Banner type="official" />
      <div className="nds-container">
        <Header
          device={isMobile ? 'mobile' : 'desktop'}
          mobileMenu="dropdown"
          organisation={organisation}
          navigationItems={navigationItems}
          showSearch
          showReportGov
        />
      </div>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer layout="columns" size="xl" data={footer} />
      {!cookieDismissed ? (
        <CookieBanner
          privacyHref="/privacy"
          onAccept={() => setCookieDismissed(true)}
          onReject={() => setCookieDismissed(true)}
        />
      ) : null}
    </div>
  );
}
```

> See `apps/showcase/src/patterns/PageShell.tsx` for the full production version with accent theming and announcement banner support.
