import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Badge, Breadcrumb, Button } from '@nigerian-design-system/react';
import { withBase } from './basePath';
import { REPO_URL } from './config';
import { NotFound } from './NotFound';
import { SiteLayout } from './SiteLayout';

type SkillDetail = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  references: { name: string; description: string }[];
  prompts: string[];
  sourceUrl: string;
};

const SKILLS: Record<string, SkillDetail> = {
  'nds-builder': {
    slug: 'nds-builder',
    name: 'nds-builder',
    tagline: 'Build compliant Nigerian MDA web pages with @nigerian-design-system/react or HTML',
    summary:
      'Grounded directly in all 38 official @nigerian-design-system/component-spec schemas, nds-builder prevents common government web pitfalls—duplicate menus, restyled .nds-* classes, missing skip links, broken mobile headers, and heavy unoptimized images.',
    highlights: [
      'Enforces mandatory landmark order: skip link → official Banner → responsive Header → main#main-content → Footer.',
      'Reminds agents that Header does NOT auto-switch on resize—must toggle device="mobile" below 1024px.',
      'Provides a component chooser table mapping citizen needs to official NDS components and repo patterns.',
      'Encodes WebP image budgets (hero <= 180 KB, infographics <= 120 KB, cards <= 60 KB) and text-free PhotoInfographic rules.',
      'Documents real MDA anti-patterns observed on legacy sites (news tickers, math captchas, HTTP-only links, vendor footers).',
    ],
    references: [
      {
        name: 'references/components.md',
        description: 'Auto-generated prop, attribute, allowed-value, and ARIA reference for all 38 NDS component specs.',
      },
      {
        name: 'references/page-shell.md',
        description: 'Copy-pasteable React PageShell with skip link, official Banner, responsive Header, Footer, and CookieBanner.',
      },
      {
        name: 'references/anti-patterns.md',
        description: 'Side-by-side MDA anti-patterns (FMAFS/FCTWB audits) and their compliant NDS replacements.',
      },
    ],
    prompts: [
      'Use nds-builder to scaffold a state Ministry of Health homepage with citizen service tasks and FAQs.',
      'Convert this legacy Nigerian agency HTML page into compliant NDS React markup without overriding .nds-* CSS.',
    ],
    sourceUrl: `${REPO_URL}/tree/main/skills/nds-builder`,
  },
  'nds-auditor': {
    slug: 'nds-auditor',
    name: 'nds-auditor',
    tagline: 'Audit live Nigerian MDA URLs or legacy codebases and migrate safely to NDS',
    summary:
      'Guides coding agents through a structured 7-pillar compliance audit—catching missing HTTPS, duplicate menus, scrolling news tickers, ALL-CAPS headlines, restyled .nds-* classes, and broken mobile headers—then verifies migrated pages with @nigerian-design-system/a11y-tests.',
    highlights: [
      'Includes a zero-dependency Node CLI scanner (scripts/audit-nds.mjs) supporting live URLs, HTML files, and React/CSS directories with --json output.',
      'Checks all 7 NDS compliance pillars with Blocker, Major, and Minor severities and exact evidence locations.',
      'Provides a phased 4-stage migration workflow: Blockers & PageShell → Component Replacements → Bandwidth & Content → Automated Verification.',
      'Enforces zero overrides of official .nds-* selectors and validates @nigerian-design-system/tokens spacing variables.',
      'Requires executable verification with @nigerian-design-system/a11y-tests (checkRendered, runContrastCheck, and nds-contrast CLI).',
    ],
    references: [
      {
        name: 'scripts/audit-nds.mjs',
        description: 'Runnable Node scanner for live URLs and React/HTML/CSS codebases with Markdown and --json output.',
      },
      {
        name: 'references/migration-map.md',
        description: 'Mapping table of 15 legacy Nigerian MDA UI patterns to official NDS React components and repo patterns.',
      },
    ],
    prompts: [
      'Use nds-auditor to audit https://agency.gov.ng and produce a prioritised blocker-first migration plan.',
      'Audit this React codebase with nds-auditor, remove any .nds-* CSS overrides, and verify contrast with @nigerian-design-system/a11y-tests.',
    ],
    sourceUrl: `${REPO_URL}/tree/main/skills/nds-auditor`,
  },
};

export function SkillDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const skill = slug ? SKILLS[slug] : undefined;

  useEffect(() => {
    if (skill) {
      document.title = `${skill.name} Skill — NDS Resources`;
    }
  }, [skill]);

  if (!skill) {
    return <NotFound />;
  }

  return (
    <SiteLayout accent="green">
      <section className="site-section" aria-labelledby="skill-title">
        <div className="nds-container site-detail-stack">
          <Breadcrumb
            items={[
              { label: 'Home', href: withBase('/') },
              { label: 'Agent skills', href: withBase('/skills') },
            ]}
            current={skill.name}
          />

          <div className="site-detail-header" data-animate="reveal">
            <Badge label="Agent Skill · SKILL.md" variant="success" />
            <h1 id="skill-title" className="site-hero__title">
              {skill.name}
            </h1>
            <p className="site-hero__lead">{skill.tagline}</p>
            <p className="site-section__intro">{skill.summary}</p>
            <div className="site-detail-actions">
              <Button
                href={skill.sourceUrl}
                variant="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View skill files on GitHub
              </Button>
              <Button href={withBase('/patterns')} variant="outline">
                Preview composed patterns
              </Button>
              <Button href={withBase('/llms.txt')} variant="outline">
                Open llms.txt
              </Button>
            </div>
          </div>

          <div className="site-grid" data-animate="stagger">
            <article className="site-panel" data-animate-item="">
              <h2>What the skill teaches agents</h2>
              <ul className="site-list">
                {skill.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="site-panel" data-animate-item="">
              <h2>Bundled references</h2>
              <ul className="site-list">
                {skill.references.map((ref) => (
                  <li key={ref.name}>
                    <strong>
                      <code>{ref.name}</code>
                    </strong>{' '}
                    — {ref.description}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="site-panel">
            <h2>Install in your coding assistant</h2>
            <p className="site-section__intro">
              Clone the repository, then link or reference <code>skills/{skill.slug}</code> for your tool:
            </p>
            <pre className="site-code-block">
              <code>{`# Claude Code\nmkdir -p ~/.claude/skills\nln -s "$(pwd)/skills/${skill.slug}" ~/.claude/skills/${skill.slug}\n\n# Antigravity\nmkdir -p ~/.gemini/config/skills\nln -s "$(pwd)/skills/${skill.slug}" ~/.gemini/config/skills/${skill.slug}\n\n# Cursor / Codex\n# Reference skills/${skill.slug}/SKILL.md in your project AGENTS.md`}</code>
            </pre>
          </article>

          <article className="site-panel">
            <h2>Example prompts</h2>
            <ul className="site-list">
              {skill.prompts.map((prompt) => (
                <li key={prompt}>
                  <code>{prompt}</code>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
