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
