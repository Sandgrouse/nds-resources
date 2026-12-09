import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Link as NdsLink } from '@nigerian-design-system/react';
import { useScrollNarrative } from '../hooks/useScrollNarrative';
import { withBase } from './basePath';
import { REPO_URL } from './config';

export function SiteLayout({
  children,
  accent,
}: {
  children: ReactNode;
  accent?: 'green' | 'blue';
}) {
  const mainRef = useRef<HTMLElement>(null);
  useScrollNarrative(mainRef);

  return (
    <div className="site-shell" data-accent={accent}>
      <header className="site-header">
        <div className="nds-container site-header__inner">
          <Link to="/" className="site-brand">
            <img src={withBase('/images/coat-of-arms.png')} alt="" width={36} height={31} aria-hidden="true" />
            <span>NDS Resources</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            <Link to="/" className="nds-link nds-link--md">
              Templates
            </Link>
            <Link to="/patterns" className="nds-link nds-link--md">
              Patterns
            </Link>
            <Link to="/skills" className="nds-link nds-link--md">
              Agent skills
            </Link>
            <Link to="/resources" className="nds-link nds-link--md">
              Resources &amp; icons
            </Link>
            <NdsLink href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </NdsLink>
          </nav>
        </div>
      </header>

      <main id="main-content" ref={mainRef} className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="nds-container site-footer__inner">
          <p>
            MIT License · Community open-source project, not affiliated with NITDA or the Federal Government of
            Nigeria.
          </p>
          <NdsLink href={REPO_URL} target="_blank" rel="noopener noreferrer">
            View on GitHub
          </NdsLink>
        </div>
      </footer>
    </div>
  );
}
