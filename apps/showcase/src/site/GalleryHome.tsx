import { useEffect } from 'react';
import { Books, Layout, Robot } from '@phosphor-icons/react';
import { Badge, Button, Card, Link as NdsLink } from '@nigerian-design-system/react';
import { templates } from '../templates/registry';
import { withBase } from './basePath';
import { REPO_URL } from './config';
import { SiteLayout } from './SiteLayout';

export function GalleryHome() {
  useEffect(() => {
    document.title = 'NDS Resources — Templates & Patterns for the Nigerian Design System';
  }, []);

  return (
    <SiteLayout>
      <section className="site-hero" aria-labelledby="gallery-hero-heading" data-animate="hero">
        <div className="nds-container site-hero__inner">
          <div data-hero-support="">
            <Badge label="Open-source MDA starter kit" variant="success" />
          </div>
          <h1 id="gallery-hero-heading" className="site-hero__title" data-hero-lead="">
            Templates, patterns, and AI skills for the Nigerian Design System
          </h1>
          <p className="site-hero__lead" data-hero-support="">
            Open-source developer resources built on{' '}
            <NdsLink href="https://www.design.gov.ng/" target="_blank" rel="noopener noreferrer">
              design.gov.ng
            </NdsLink>{' '}
            so Nigerian ministries, departments, and agencies can ship fast, accessible, low-bandwidth websites
            without starting from scratch.
          </p>
          <p className="site-hero__meta-note" data-hero-support="">
            Community open-source project — not an official Government of Nigeria or NITDA website.
          </p>
          <div className="site-hero__actions" data-hero-support="">
            <Button href="#templates" variant="primary">
              Browse templates
            </Button>
            <Button href={withBase('/patterns')} variant="secondary">
              Explore patterns
            </Button>
            <Button href={withBase('/skills/nds-builder')} variant="outline">
              Agent skill
            </Button>
          </div>
        </div>
      </section>

      <section id="templates" className="site-section" aria-labelledby="templates-heading">
        <div className="nds-container">
          <header className="site-section__header" data-animate="reveal">
            <h2 id="templates-heading" className="site-section__title">
              MDA website templates
            </h2>
            <p className="site-section__intro">
              Full-page React templates built with official NDS components. All ministry copy lives in each
              template&apos;s <code>content.ts</code> file so teams can adapt and deploy rapidly.
            </p>
          </header>
          <div className="site-grid" data-animate="stagger">
            {templates.map((tpl) => (
              <div key={tpl.slug} className="site-card-slot" data-animate-item="">
                <Card
                  href={withBase(`/templates/${tpl.slug}`)}
                  title={tpl.name}
                  caption={tpl.organisation}
                  body={tpl.summary}
                  imageSrc={withBase(tpl.thumbnail)}
                  imageAlt={`${tpl.name} template preview`}
                  imageRatio="16:9"
                  headingLevel={3}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--subtle" aria-labelledby="resources-heading">
        <div className="nds-container">
          <header className="site-section__header" data-animate="reveal">
            <h2 id="resources-heading" className="site-section__title">
              Build faster with patterns, skills, and community tools
            </h2>
            <p className="site-section__intro">
              Everything you need alongside the official React, HTML, and WordPress kits — plus open-source skill
              guides and proposed MDA icons.
            </p>
          </header>
          <div className="site-grid--3" data-animate="stagger">
            <div className="site-card-slot" data-animate-item="">
              <Card
                href={withBase('/patterns')}
                title="Page & section patterns"
                caption={
                  <span className="nds-patterns-task-icon" aria-hidden="true">
                    <Layout size={24} weight="fill" aria-hidden="true" />
                  </span>
                }
                body="Copyable PageShell, HeroSection, ImpactFigures, PhotoInfographic, TaskGrid, StorySteps, NewsList, FAQ, Leadership, and OfficeLocation."
                headingLevel={3}
              />
            </div>
            <div className="site-card-slot" data-animate-item="">
              <Card
                href={withBase('/skills/nds-builder')}
                title="nds-builder agent skill"
                caption={
                  <span className="nds-patterns-task-icon" aria-hidden="true">
                    <Robot size={24} weight="fill" aria-hidden="true" />
                  </span>
                }
                body="Learn what the skill teaches coding agents, copy install commands for Claude Code, Cursor, Codex, and Antigravity, and inspect the 38 component specs."
                headingLevel={3}
              />
            </div>
            <div className="site-card-slot" data-animate-item="">
              <Card
                href={withBase('/resources')}
                title="Community resource directory"
                caption={
                  <span className="nds-patterns-task-icon" aria-hidden="true">
                    <Books size={24} weight="fill" aria-hidden="true" />
                  </span>
                }
                body="Browse official NDS packages, community templates, developer tools, and our proposed Phosphor Fill MDA icon set — or submit yours via GitHub."
                headingLevel={3}
              />
            </div>
          </div>
          <p className="site-section__note">
            Want to contribute a template, Figma kit, or skill?{' '}
            <NdsLink href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">
              Read the contributing guide on GitHub
            </NdsLink>
            .
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
