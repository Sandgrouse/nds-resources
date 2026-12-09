import { Button } from '@nigerian-design-system/react';
import { withBase } from './basePath';
import { REPO_URL } from './config';
import { SiteLayout } from './SiteLayout';

export function NotFound() {
  return (
    <SiteLayout>
      <section className="site-section" aria-labelledby="not-found-heading">
        <div className="nds-container site-stub-box">
          <h1 id="not-found-heading">Page not found</h1>
          <p className="site-section__intro">
            The template, pattern, skill, or service route you requested does not exist in this showcase.
          </p>
          <div className="site-hero__actions">
            <Button href={withBase('/')} variant="primary">
              Back to all templates
            </Button>
            <Button href={REPO_URL} variant="outline" target="_blank" rel="noopener noreferrer">
              View repository
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
