import { Button, Link } from '@nigerian-design-system/react';
import { REPO_URL } from './config';

export function NotFound() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nds-container site-header__inner">
          <Link href="/" standalone size="md">
            NDS Resources
          </Link>
        </div>
      </header>
      <main id="main-content" className="site-main">
        <section className="site-section" aria-labelledby="not-found-heading">
          <div className="nds-container site-stub-box">
            <h1 id="not-found-heading">Page not found</h1>
            <p className="site-section__intro">
              The template, pattern, or service route you requested does not exist in this showcase.
            </p>
            <div className="site-hero__actions">
              <Button href="/" variant="primary">
                Back to all templates
              </Button>
              <Button href={`${REPO_URL}`} variant="outline" target="_blank" rel="noopener noreferrer">
                View repository
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
