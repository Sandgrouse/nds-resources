import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Link as NdsLink } from '@nigerian-design-system/react';
import { templates } from '../templates/registry';
import { REPO_URL } from './config';

export function GalleryHome() {
  useEffect(() => {
    document.title = 'NDS Resources — Templates & Patterns for the Nigerian Design System';
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nds-container site-header__inner">
          <Link to="/" className="site-brand">
            <img
              src="/images/coat-of-arms.png"
              alt=""
              width={36}
              height={31}
              aria-hidden="true"
            />
            <span>NDS Resources</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            <Link to="/patterns" className="nds-link nds-link--md">
              Patterns
            </Link>
            <NdsLink href={`${REPO_URL}/tree/main/skills/nds-builder`} target="_blank" rel="noopener noreferrer">
              Agent skill
            </NdsLink>
            <NdsLink href={`${REPO_URL}/tree/main/resources`} target="_blank" rel="noopener noreferrer">
              Community resources
            </NdsLink>
            <NdsLink href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">
              Contribute
            </NdsLink>
          </nav>
        </div>
      </header>

      <main id="main-content" className="site-main">
        <section className="site-hero" aria-labelledby="gallery-hero-heading">
          <div className="nds-container site-hero__inner">
            <h1 id="gallery-hero-heading" className="site-hero__title">
              Templates, patterns, and AI skills for the Nigerian Design System
            </h1>
            <p className="site-hero__lead">
              Open-source developer resources built on{' '}
              <NdsLink href="https://www.design.gov.ng/" target="_blank" rel="noopener noreferrer">
                design.gov.ng
              </NdsLink>{' '}
              so Nigerian ministries, departments, and agencies can ship fast, accessible, low-bandwidth websites
              without starting from scratch.
            </p>
            <p className="site-section__intro">
              Community open-source project — not an official Government of Nigeria or NITDA website.
            </p>
            <div className="site-hero__actions">
              <Button href="#templates" variant="primary">
                Browse templates
              </Button>
              <Button href="/patterns" variant="secondary">
                Explore patterns
              </Button>
            </div>
          </div>
        </section>

        <section id="templates" className="site-section" aria-labelledby="templates-heading">
          <div className="nds-container">
            <header className="site-section__header">
              <h2 id="templates-heading" className="site-section__title">
                MDA website templates
              </h2>
              <p className="site-section__intro">
                Full-page React templates built with official NDS components. All ministry copy lives in each
                template&apos;s <code>content.ts</code> file so teams can adapt and deploy rapidly.
              </p>
            </header>
            <div className="site-grid">
              {templates.map((tpl) => (
                <Card
                  key={tpl.slug}
                  href={`/templates/${tpl.slug}`}
                  title={tpl.name}
                  caption={tpl.organisation}
                  body={tpl.summary}
                  imageSrc={tpl.thumbnail}
                  imageAlt={`${tpl.name} template preview`}
                  imageRatio="16:9"
                  headingLevel={3}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section--subtle" aria-labelledby="resources-heading">
          <div className="nds-container">
            <header className="site-section__header">
              <h2 id="resources-heading" className="site-section__title">
                Build faster with patterns, skills, and community tools
              </h2>
              <p className="site-section__intro">
                Everything you need alongside the official React, HTML, and WordPress kits.
              </p>
            </header>
            <div className="site-grid--3">
              <Card
                href="/patterns"
                title="Page & section patterns"
                body="Copyable PageShell, HeroSection, ImpactFigures, PhotoInfographic, TaskGrid, StorySteps, NewsList, FAQ, Leadership, and OfficeLocation."
                headingLevel={3}
              />
              <Card
                href={`${REPO_URL}/tree/main/skills/nds-builder`}
                title="nds-builder agent skill"
                body="Installable skill for Claude Code, Cursor, Codex, and Antigravity backed by all 38 official @nigerian-design-system/component-spec schemas."
                headingLevel={3}
              />
              <Card
                href={`${REPO_URL}/tree/main/resources`}
                title="Community resource directory"
                body="Curated index of official NDS packages, Figma boards, templates, and developer tools. Open a PR to add yours."
                headingLevel={3}
              />
            </div>
          </div>
        </section>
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
