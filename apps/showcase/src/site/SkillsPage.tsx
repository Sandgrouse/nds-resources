import { useEffect } from 'react';
import { Badge, Button, Card } from '@nigerian-design-system/react';
import { REPO_URL } from './config';
import { SiteLayout } from './SiteLayout';

export function SkillsPage() {
  useEffect(() => {
    document.title = 'Agent Skills — NDS Resources';
  }, []);

  return (
    <SiteLayout accent="green">
      <section className="site-hero" aria-labelledby="skills-hero-heading">
        <div className="nds-container site-hero__inner">
          <Badge label="AI coding agent tooling" variant="info" />
          <h1 id="skills-hero-heading" className="site-hero__title">
            Agent skills for the Nigerian Design System
          </h1>
          <p className="site-hero__lead">
            Portable instruction packs that teach AI coding assistants how to assemble compliant Nigerian MDA websites
            using official NDS components, tokens, and accessibility rules.
          </p>
          <div className="site-hero__actions">
            <Button href="/skills/nds-builder" variant="primary">
              Explore nds-builder skill
            </Button>
            <Button
              href={`${REPO_URL}/tree/main/skills`}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Browse /skills on GitHub
            </Button>
          </div>
        </div>
      </section>

      <section className="site-section" aria-labelledby="skills-catalog-heading">
        <div className="nds-container">
          <header className="site-section__header">
            <h2 id="skills-catalog-heading" className="site-section__title">
              Available skills
            </h2>
            <p className="site-section__intro">
              Each skill follows the open <code>SKILL.md</code> standard so it works across Claude Code, Antigravity,
              Cursor, and Codex.
            </p>
          </header>
          <div className="site-grid">
            <Card
              href="/skills/nds-builder"
              title="nds-builder"
              caption="Includes all 38 official component specs"
              body="Teaches agents the mandatory PageShell landmark order, responsive Header device switching, low-bandwidth WebP rules, PhotoInfographic composition, and common MDA anti-patterns to avoid."
              headingLevel={3}
            />
            <Card
              href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}
              title="Contribute a new skill"
              caption="Open for PRs"
              body="Building an accessibility auditor, WordPress block helper, or Next.js migration skill for NDS? Follow the contributing guide to add it to skills/."
              headingLevel={3}
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
