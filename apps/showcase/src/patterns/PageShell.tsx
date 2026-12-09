import { useRef, useState, type ReactNode } from 'react';
import {
  Banner,
  CookieBanner,
  Footer,
  Header,
  type BannerProps,
  type FooterData,
  type FooterLayout,
  type HeaderNavigationItem,
  type HeaderOrganisation,
} from '@nigerian-design-system/react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollNarrative } from '../hooks/useScrollNarrative';
import { withBase } from '../site/basePath';
import './patterns.css';

export const MOBILE_NAV_QUERY = '(max-width: 1023px)';

export type PageShellProps = {
  organisation: HeaderOrganisation;
  navigationItems: HeaderNavigationItem[];
  footer: FooterData;
  footerLayout?: FooterLayout;
  accent?: 'green' | 'blue';
  announcement?: Omit<BannerProps, 'type'>;
  showCookieBanner?: boolean;
  privacyHref?: string;
  children: ReactNode;
};

export function PageShell({
  organisation,
  navigationItems,
  footer,
  footerLayout = 'columns',
  accent = 'green',
  announcement,
  showCookieBanner = false,
  privacyHref = '#privacy',
  children,
}: PageShellProps) {
  const isMobile = useMediaQuery(MOBILE_NAV_QUERY);
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useScrollNarrative(mainRef);

  const normalizedOrganisation: HeaderOrganisation = {
    ...organisation,
    href: organisation.href ? withBase(organisation.href) : undefined,
    coatOfArmsSrc: organisation.coatOfArmsSrc
      ? withBase(organisation.coatOfArmsSrc)
      : withBase('/images/coat-of-arms.png'),
    logoSrc: organisation.logoSrc ? withBase(organisation.logoSrc) : undefined,
    sealSrc: organisation.sealSrc ? withBase(organisation.sealSrc) : undefined,
  };

  const normalizedNav: HeaderNavigationItem[] = navigationItems.map((item) => ({
    ...item,
    href: item.href ? withBase(item.href) : undefined,
    subMenu: item.subMenu
      ? {
          ...item.subMenu,
          links: item.subMenu.links.map((sub) => ({ ...sub, href: withBase(sub.href) })),
        }
      : undefined,
  }));

  const normalizedFooter: FooterData = {
    ...footer,
    organisation: {
      ...footer.organisation,
      href: withBase(footer.organisation.href),
      logoSrc: withBase(footer.organisation.logoSrc),
    },
    groups: footer.groups?.map((group) => ({
      ...group,
      links: group.links.map((link) => ({ ...link, href: withBase(link.href) })),
    })),
    legal: footer.legal?.map((entry) =>
      entry.type === 'link' ? { ...entry, href: withBase(entry.href) } : entry,
    ),
  };

  return (
    <div className="nds-patterns-shell" data-accent={accent}>
      <a className="nds-patterns-skip-link" href="#main-content">
        Skip to main content
      </a>

      <Banner type="official" />

      {announcement ? <Banner type="site-wide" {...announcement} /> : null}

      <div className="nds-patterns-header-wrap">
        <div className="nds-container">
          <Header
            device={isMobile ? 'mobile' : 'desktop'}
            mobileMenu="dropdown"
            organisation={normalizedOrganisation}
            navigationItems={normalizedNav}
            showSearch
            showReportGov
          />
        </div>
      </div>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="nds-patterns-main" data-accent={accent}>
        {children}
      </main>

      <Footer layout={footerLayout} size="xl" data={normalizedFooter} />

      {showCookieBanner && !cookieDismissed ? (
        <CookieBanner
          title="Cookies on this website"
          messageLead="We use essential cookies to make this service work. Read our "
          privacyHref={withBase(privacyHref)}
          privacyLinkText="privacy notice"
          messageTail=" for more details."
          acceptLabel="Accept cookies"
          rejectLabel="Reject non-essential"
          onAccept={() => setCookieDismissed(true)}
          onReject={() => setCookieDismissed(true)}
        />
      ) : null}
    </div>
  );
}
