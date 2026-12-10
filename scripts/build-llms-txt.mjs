import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const PAGES_BASE = 'https://sandgrouse.github.io/nds-resources';
const REPO_BASE = 'https://github.com/Sandgrouse/nds-resources';
const RAW_BASE = 'https://raw.githubusercontent.com/Sandgrouse/nds-resources/main';

const PATTERNS = [
  ['PageShell', 'apps/showcase/src/patterns/PageShell.tsx', 'Mandatory landmark wrapper with skip link, official Banner, responsive Header, main#main-content, Footer, and CookieBanner.'],
  ['HeroSection', 'apps/showcase/src/patterns/HeroSection.tsx', 'Split or overlay hero supporting photography, InfographicFigure, stat callouts, and task search bars.'],
  ['ImpactFigures', 'apps/showcase/src/patterns/ImpactFigures.tsx', 'Renders NDS KeyFigures or 2-column metric cards paired with 3D mini-infographic renders and source notes.'],
  ['PhotoInfographic', 'apps/showcase/src/patterns/PhotoInfographic.tsx', 'Text-free 3D/photo imagery paired with semantic HTML callouts that collapse into a readable grid on mobile.'],
  ['TaskGrid', 'apps/showcase/src/patterns/TaskGrid.tsx', 'Citizen task-first entry grid using clickable NDS Card components with icons or images.'],
  ['StorySteps', 'apps/showcase/src/patterns/StorySteps.tsx', 'Ordered guidance steps arranged horizontally on desktop and stacked cleanly on mobile.'],
  ['NewsList', 'apps/showcase/src/patterns/NewsList.tsx', 'Formatted news, press releases, and advisories with Nigeria-formatted dates and category tags.'],
  ['LeadershipSection', 'apps/showcase/src/patterns/LeadershipSection.tsx', 'Uses official .nds-meet-the-leadership and .nds-person-card markup contracts for officials.'],
  ['FaqSection', 'apps/showcase/src/patterns/FaqSection.tsx', 'Balanced two-column FAQ split pairing help guidance with the official NDS Accordion component.'],
  ['OfficeLocation', 'apps/showcase/src/patterns/OfficeLocation.tsx', 'Wraps ContactBlock with email, phones, regional addresses, hours, and OpenStreetMap directions.'],
];

async function resolvePackageDir(pkgName) {
  const candidates = [
    path.join(rootDir, 'apps/showcase/node_modules', pkgName),
    path.join(rootDir, 'node_modules', pkgName),
  ];
  for (const dir of candidates) {
    try {
      await fs.access(dir);
      return dir;
    } catch {
      // try next
    }
  }
  throw new Error(`Could not find ${pkgName}. Run pnpm install first.`);
}

function stripFrontmatter(md) {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n+/, '').trim();
}

function formatAttribute(attr) {
  const req = attr.required ? 'required' : 'optional';
  const def = attr.default !== undefined ? `, default: \`${JSON.stringify(attr.default)}\`` : '';
  const values =
    Array.isArray(attr.allowedValues) && attr.allowedValues.length > 0
      ? ` (allowed: ${attr.allowedValues.map((v) => `\`${v}\``).join(', ')})`
      : '';
  const ariaNote = attr.aria ? ' [ARIA]' : '';
  const desc = attr.description ? `: ${attr.description}` : '';
  return `- \`${attr.name}\` (\`${attr.type}\`, ${req}${def})${ariaNote}${values}${desc}`;
}

function parseTokensCss(css) {
  const groups = new Map();
  const re = /^\s*(--nds-([a-z0-9-]+?)-[a-z0-9-]+|(--nds-[a-z0-9-]+)):\s*([^;]+);(?:\s*\/\*\*?\s*(.*?)\s*\*\/)?/gm;
  let match;
  while ((match = re.exec(css)) !== null) {
    const name = match[1];
    const parts = name.replace('--nds-', '').split('-');
    const category = parts[0] || 'other';
    const value = match[4].trim();
    const comment = match[5] ? match[5].trim() : '';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push({ name, value, comment });
  }
  return groups;
}

async function main() {
  const specDir = await resolvePackageDir('@nigerian-design-system/component-spec');
  const tokensDir = await resolvePackageDir('@nigerian-design-system/tokens');

  const specFiles = (await fs.readdir(specDir)).filter((f) => f.endsWith('.spec.json')).sort();
  const specs = [];
  for (const file of specFiles) {
    specs.push(JSON.parse(await fs.readFile(path.join(specDir, file), 'utf8')));
  }

  const tokensCss = await fs.readFile(path.join(tokensDir, 'dist/tokens.css'), 'utf8');
  const tokenGroups = parseTokensCss(tokensCss);
  const spacingTokens = (tokenGroups.get('spacing') || []).map((t) =>
    t.name.replace('--nds-spacing-', ''),
  );

  const [
    builderSkillMd,
    antiPatternsMd,
    auditorSkillMd,
    migrationMapMd,
    missingIconsMd,
    resourcesRaw,
  ] = await Promise.all([
    fs.readFile(path.join(rootDir, 'skills/nds-builder/SKILL.md'), 'utf8'),
    fs.readFile(path.join(rootDir, 'skills/nds-builder/references/anti-patterns.md'), 'utf8'),
    fs.readFile(path.join(rootDir, 'skills/nds-auditor/SKILL.md'), 'utf8'),
    fs.readFile(path.join(rootDir, 'skills/nds-auditor/references/migration-map.md'), 'utf8'),
    fs.readFile(path.join(rootDir, 'resources/missing-icons.md'), 'utf8'),
    fs.readFile(path.join(rootDir, 'resources/resources.json'), 'utf8'),
  ]);

  const resources = JSON.parse(resourcesRaw);

  const llmsTxtLines = [
    '# NDS Resources',
    '',
    '> Open-source React templates, composed patterns, AI agent skills, and machine-readable component specs for the Nigerian Design System (https://www.design.gov.ng/). Community project, not affiliated with NITDA or the Federal Government of Nigeria.',
    '',
    'Key non-negotiable rules for AI coding agents building or auditing NDS interfaces:',
    '',
    '- Install `@nigerian-design-system/react` and `@nigerian-design-system/styles`; import styles once before custom CSS.',
    '- Keep official `.nds-*` classes untouched; style custom sections strictly with `--nds-*` CSS custom properties.',
    `- Valid \`--nds-spacing-*\` scale steps: ${spacingTokens.map((s) => `\`${s}\``).join(', ')}.`,
    '- Place the skip link (`href="#main-content"`) as the first focusable element, followed by `<Banner type="official" />`, responsive `<Header device={isMobile ? "mobile" : "desktop"}>`, single `<main id="main-content">` with one `<h1>`, and `<Footer>`.',
    '- NDS `Header` does not switch automatically on resize; toggle `device="mobile"` below `1024px`.',
    '',
    '## Full Machine-Readable Spec Bundle',
    '',
    `- [llms-full.txt](${PAGES_BASE}/llms-full.txt): Single-file context containing all ${specs.length} NDS component specs, design tokens CSS variables, composed patterns, nds-builder & nds-auditor guidance, and community resources.`,
    '',
    '## AI Agent Skills',
    '',
    `- [nds-builder Skill Guide](${PAGES_BASE}/skills/nds-builder): Build compliant Nigerian MDA web pages ([SKILL.md](${RAW_BASE}/skills/nds-builder/SKILL.md)).`,
    `- [nds-auditor Skill Guide](${PAGES_BASE}/skills/nds-auditor): Audit live MDA URLs or codebases and migrate to NDS with \`@nigerian-design-system/a11y-tests\` ([SKILL.md](${RAW_BASE}/skills/nds-auditor/SKILL.md)).`,
    `- [NDS Component Specs Reference](${RAW_BASE}/skills/nds-builder/references/components.md): Generated reference for all ${specs.length} official components.`,
    `- [Legacy MDA Anti-Patterns](${RAW_BASE}/skills/nds-builder/references/anti-patterns.md): Common legacy ministry website defects and compliant NDS fixes.`,
    `- [Legacy to NDS Migration Map](${RAW_BASE}/skills/nds-auditor/references/migration-map.md): Mapping of 15 legacy UI patterns to NDS React components and patterns.`,
    '',
    '## Live MDA Templates',
    '',
    `- [Federal Ministry of Agriculture & Food Security (fmafs-home)](${PAGES_BASE}/templates/fmafs-home): Data-led ministry homepage with 3D farmland infographics and audience tasks ([source](${REPO_BASE}/tree/main/apps/showcase/src/templates/fmafs-home)).`,
    `- [FCT Water Board (fctwb-home)](${PAGES_BASE}/templates/fctwb-home): Utility portal with 24/7 emergency banner, interactive water consumption calculator, meter form, and mobile app showcase ([source](${REPO_BASE}/tree/main/apps/showcase/src/templates/fctwb-home)).`,
    '',
    '## Composed Patterns',
    '',
    `- [Live Pattern Library](${PAGES_BASE}/patterns): Interactive previews of all ${PATTERNS.length} composed React page patterns.`,
    ...PATTERNS.map(([name, file, desc]) => `- [${name}](${REPO_BASE}/blob/main/${file}): ${desc}`),
    '',
    '## Official NDS Packages & Community Directory',
    '',
    '- [Nigerian Design System Official Docs](https://www.design.gov.ng/): Principles, foundations, components, and kits.',
    '- [@nigerian-design-system/react](https://www.npmjs.com/package/@nigerian-design-system/react): Official React 18/19 component library.',
    '- [@nigerian-design-system/styles](https://www.npmjs.com/package/@nigerian-design-system/styles): Token-driven framework-agnostic CSS.',
    '- [@nigerian-design-system/tokens](https://www.npmjs.com/package/@nigerian-design-system/tokens): Design tokens (CSS, SCSS, JS, JSON, PHP).',
    '- [@nigerian-design-system/component-spec](https://www.npmjs.com/package/@nigerian-design-system/component-spec): Machine-readable schemas for all 38 components.',
    '- [@nigerian-design-system/a11y-tests](https://www.npmjs.com/package/@nigerian-design-system/a11y-tests): Official axe-core and WCAG contrast verification helpers.',
    `- [Community Resource Directory](${PAGES_BASE}/resources): Filterable catalog of ${resources.length} official and community resources ([resources.json](${RAW_BASE}/resources/resources.json)).`,
    `- [Proposed Missing MDA Icons](${RAW_BASE}/resources/missing-icons.md): Specification of 24 Phosphor Fill icons for public-sector portals.`,
    '',
  ];

  const llmsTxt = llmsTxtLines.join('\n');

  const fullLines = [
    '# NDS Resources — Complete LLM Context Bundle',
    '',
    `> Self-contained context generated from \`@nigerian-design-system/component-spec\` (${specs.length} components), \`@nigerian-design-system/tokens\`, \`nds-resources\` skills, patterns, and community directory.`,
    '',
    '## 1. NDS Builder Guide (`skills/nds-builder`)',
    '',
    stripFrontmatter(builderSkillMd),
    '',
    '## 2. NDS Auditor & Migration Guide (`skills/nds-auditor`)',
    '',
    stripFrontmatter(auditorSkillMd),
    '',
    '## 3. Legacy MDA Anti-Patterns',
    '',
    antiPatternsMd.trim(),
    '',
    '## 4. Legacy UI to NDS Migration Map',
    '',
    migrationMapMd.trim(),
    '',
    '## 5. Composed Repo Patterns (`apps/showcase/src/patterns/`)',
    '',
    ...PATTERNS.map(([name, file, desc]) => `- **${name}** (\`${file}\`): ${desc}`),
    '',
    '## 6. Official Design Tokens (`@nigerian-design-system/tokens/dist/tokens.css`)',
    '',
    `Valid \`--nds-spacing-*\` suffixes: ${spacingTokens.map((s) => `\`${s}\``).join(', ')}`,
    '',
  ];

  for (const [category, items] of [...tokenGroups.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    fullLines.push(`### Tokens: \`${category}\` (${items.length})`);
    fullLines.push('');
    for (const item of items) {
      const note = item.comment ? ` — ${item.comment}` : '';
      fullLines.push(`- \`${item.name}\`: \`${item.value}\`${note}`);
    }
    fullLines.push('');
  }

  fullLines.push(`## 7. Official NDS Component Specs (${specs.length} components from \`@nigerian-design-system/component-spec\`)`);
  fullLines.push('');

  for (const spec of specs) {
    fullLines.push(`## \`${spec.name}\``);
    fullLines.push('');
    if (spec.description) {
      fullLines.push(spec.description);
      fullLines.push('');
    }
    fullLines.push(`- **HTML template:** \`${spec.template}\``);
    if (Array.isArray(spec.attributes) && spec.attributes.length > 0) {
      fullLines.push('');
      for (const attr of spec.attributes) {
        fullLines.push(formatAttribute(attr));
      }
    }
    if (Array.isArray(spec.examples) && spec.examples.length > 0) {
      fullLines.push('');
      fullLines.push(`**Variants / examples:** ${spec.examples.map((e) => `\`${e.id}\``).join(', ')}`);
    }
    fullLines.push('');
  }

  fullLines.push(`## 8. Community Resources Directory (${resources.length} entries)`);
  fullLines.push('');
  for (const r of resources) {
    fullLines.push(`- **${r.name}** (${r.type}, ${r.license}, by ${r.author}): ${r.description} — ${r.url}`);
  }
  fullLines.push('');
  fullLines.push('## 9. Proposed Missing MDA Icons');
  fullLines.push('');
  fullLines.push(missingIconsMd.trim());
  fullLines.push('');

  const llmsFullTxt = fullLines.join('\n');

  const outRootLlms = path.join(rootDir, 'llms.txt');
  const outPublicLlms = path.join(rootDir, 'apps/showcase/public/llms.txt');
  const outPublicFull = path.join(rootDir, 'apps/showcase/public/llms-full.txt');

  await Promise.all([
    fs.writeFile(outRootLlms, llmsTxt, 'utf8'),
    fs.writeFile(outPublicLlms, llmsTxt, 'utf8'),
    fs.writeFile(outPublicFull, llmsFullTxt, 'utf8'),
  ]);

  console.log(
    `Generated llms.txt (${llmsTxt.length} chars), apps/showcase/public/llms.txt, and apps/showcase/public/llms-full.txt (${llmsFullTxt.length} chars, ${specs.length} component specs, ${tokenGroups.size} token groups).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
