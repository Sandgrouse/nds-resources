#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const OFFICIAL_NDS_CLASS_RE =
  /(?:^|[\s,{>+~])(\.nds-(?:accordion|alert|badge|banner|breadcrumb|button|card|checkbox|combo-box|contact-block|container|cookie(?:-banner)?|data-table|date-input|error-summary|faq|file-upload|footer|header|input(?:-group)?|key-figures|language-switcher|link|lockup|map-embed|meet-the-leadership|modal|pagination|person-card|radio|search-field|select|stepper|table|tabs|text-input|textarea|toast|toggle|video-embed))\b/g;

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage', '__tests__', 'public']);

function parseArgs(argv) {
  let target = '';
  let json = false;
  for (const arg of argv) {
    if (arg === '--json') json = true;
    else if (!target && !arg.startsWith('-')) target = arg;
  }
  return { target, json };
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, ' '));
}

function extractJsxOpenTag(source, startIndex) {
  let braceDepth = 0;
  let quote = null;
  for (let i = startIndex; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '{') braceDepth++;
    else if (ch === '}' && braceDepth > 0) braceDepth--;
    else if (ch === '>' && braceDepth === 0) {
      return source.slice(startIndex, i + 1);
    }
  }
  return source.slice(startIndex, Math.min(source.length, startIndex + 500));
}

function addFinding(findings, severity, pillar, location, message, replacement) {
  findings.push({ severity, pillar, location, message, replacement });
}

function auditCssText(css, fileLabel, findings) {
  const cleaned = stripCssComments(css);
  OFFICIAL_NDS_CLASS_RE.lastIndex = 0;
  let match;
  while ((match = OFFICIAL_NDS_CLASS_RE.exec(cleaned)) !== null) {
    const cls = match[1];
    const line = lineNumberAt(cleaned, match.index);
    addFinding(
      findings,
      'Blocker',
      'NDS Markup & Token Integrity',
      `${fileLabel}:${line}`,
      `Custom CSS selector "${cls}" overrides official NDS component styles.`,
      'Remove the override and style only custom layout containers with --nds-* tokens.',
    );
  }
}

function auditHtml(html, locationLabel, findings) {
  const styleBlocks = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
  for (const block of styleBlocks) {
    auditCssText(block[1], `${locationLabel} <style>`, findings);
  }

  const sanitized = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  const bodyMatch = sanitized.match(/<body\b[^>]*>([\s\S]*)/i);
  const body = bodyMatch ? bodyMatch[1] : sanitized;

  const firstAnchor = body.match(/<a\b([^>]*)>/i);
  const skipLinkMatch = body.match(/<a\b[^>]*href=["']#main-content["'][^>]*>/i);
  if (!skipLinkMatch) {
    addFinding(
      findings,
      'Blocker',
      'Page Shell & Landmarks',
      locationLabel,
      'Missing skip link targeting "#main-content".',
      'Add <a className="nds-patterns-skip-link" href="#main-content">Skip to main content</a> as the first focusable element.',
    );
  } else if (firstAnchor && !/href=["']#main-content["']/i.test(firstAnchor[1])) {
    addFinding(
      findings,
      'Blocker',
      'Page Shell & Landmarks',
      locationLabel,
      'Skip link href="#main-content" is not the first <a> inside <body>.',
      'Move the skip link ahead of the official banner and header links.',
    );
  }

  if (!/<main\b[^>]*\bid=["']main-content["']/i.test(body)) {
    addFinding(
      findings,
      'Major',
      'Page Shell & Landmarks',
      locationLabel,
      'Missing <main id="main-content"> landmark.',
      'Wrap page content in <main id="main-content" tabIndex={-1}> inside PageShell.',
    );
  }

  const h1Matches = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length === 0) {
    addFinding(
      findings,
      'Blocker',
      'Page Shell & Landmarks',
      locationLabel,
      'Page has no <h1> heading.',
      'Render exactly one <h1> inside <main id="main-content">.',
    );
  } else if (h1Matches.length > 1) {
    addFinding(
      findings,
      'Blocker',
      'Page Shell & Landmarks',
      locationLabel,
      `Found ${h1Matches.length} <h1> elements; NDS pages require exactly one.`,
      'Downgrade secondary headings to <h2> or <h3>.',
    );
  }

  if (/<marquee\b/i.test(body) || /class=["'][^"']*(?:news-ticker|marquee)[^"']*["']/i.test(body)) {
    addFinding(
      findings,
      'Major',
      'Citizen-First IA',
      locationLabel,
      'Detected <marquee> or news-ticker element.',
      'Replace scrolling tickers with static NewsList cards and <time dateTime>.',
    );
  }

  const navTags = [...body.matchAll(/<nav\b([^>]*)>/gi)].filter(
    (m) => !/aria-label=["'][^"']*(?:breadcrumb|pagination)[^"']*["']/i.test(m[1]),
  );
  if (navTags.length > 2) {
    addFinding(
      findings,
      'Major',
      'Citizen-First IA',
      locationLabel,
      `Found ${navTags.length} navigation landmarks, suggesting duplicated menus.`,
      'Consolidate primary menus into a single NDS <Header navigationItems={...} />.',
    );
  }

  const imgs = [...body.matchAll(/<img\b([^>]*)>/gi)];
  let missingAlt = 0;
  let missingDims = 0;
  for (const img of imgs) {
    const attrs = img[1];
    if (!/\balt\s*=/i.test(attrs)) missingAlt++;
    if (!/\bwidth\s*=/i.test(attrs) || !/\bheight\s*=/i.test(attrs)) missingDims++;
  }
  if (missingAlt > 0) {
    addFinding(
      findings,
      'Blocker',
      'Accessibility (WCAG 2.1 AA)',
      locationLabel,
      `Found ${missingAlt} <img> element(s) missing an alt attribute.`,
      'Provide descriptive alt text or alt="" only for decorative imagery.',
    );
  }
  if (missingDims > 0) {
    addFinding(
      findings,
      'Minor',
      'Low-Bandwidth Performance',
      locationLabel,
      `Found ${missingDims} <img> element(s) missing explicit width/height attributes.`,
      'Add explicit width and height attributes to prevent layout shift (CLS).',
    );
  }

  const httpRefs = [...body.matchAll(/\b(?:src|href)=["'](http:\/\/[^"']+)["']/gi)].filter(
    (m) => !/^http:\/\/(?:localhost|127\.0\.0\.1|www\.w3\.org)/i.test(m[1]),
  );
  if (httpRefs.length > 0) {
    addFinding(
      findings,
      'Major',
      'Security & Trust',
      locationLabel,
      `Found ${httpRefs.length} insecure http:// link(s) or asset reference(s).`,
      'Upgrade external assets and links to https://.',
    );
  }

  const headings = [...body.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)];
  const allCaps = headings.filter((m) => {
    const text = m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const alpha = text.replace(/[^A-Za-z]/g, '');
    return alpha.length >= 12 && text === text.toUpperCase();
  });
  if (allCaps.length > 0) {
    addFinding(
      findings,
      'Minor',
      'Content & Governance',
      locationLabel,
      `Found ${allCaps.length} ALL-CAPS heading(s).`,
      'Write ministry and portal headings in sentence case.',
    );
  }

  if (!/Federal Government of Nigeria|nds-banner/i.test(body)) {
    addFinding(
      findings,
      'Major',
      'Security & Trust',
      locationLabel,
      'Missing official Federal Government of Nigeria banner cue.',
      'Render <Banner type="official" /> via PageShell at the top of the page.',
    );
  }
}

function auditReactFile(source, fileLabel, findings) {
  const headerRe = /<Header\b/g;
  let m;
  while ((m = headerRe.exec(source)) !== null) {
    const tag = extractJsxOpenTag(source, m.index);
    if (!/\bdevice\s*=/.test(tag)) {
      addFinding(
        findings,
        'Major',
        'Page Shell & Landmarks',
        `${fileLabel}:${lineNumberAt(source, m.index)}`,
        '<Header> is missing an explicit device prop ("mobile" | "desktop").',
        'Pass device={isMobile ? "mobile" : "desktop"} driven by a max-width: 1023px media query.',
      );
    }
  }

  const marqueeRe = /<marquee\b/gi;
  while ((m = marqueeRe.exec(source)) !== null) {
    addFinding(
      findings,
      'Major',
      'Citizen-First IA',
      `${fileLabel}:${lineNumberAt(source, m.index)}`,
      'Found deprecated <marquee> ticker in JSX.',
      'Replace with static NewsList cards and <time dateTime>.',
    );
  }

  const imgRe = /<img\b/g;
  while ((m = imgRe.exec(source)) !== null) {
    const tag = extractJsxOpenTag(source, m.index);
    if (!/\balt\s*=/.test(tag)) {
      addFinding(
        findings,
        'Blocker',
        'Accessibility (WCAG 2.1 AA)',
        `${fileLabel}:${lineNumberAt(source, m.index)}`,
        '<img> element is missing an alt prop.',
        'Add meaningful alt="..." or alt="" for purely decorative images.',
      );
    }
  }
}

async function walkFiles(dirPath) {
  const out = [];
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await walkFiles(full)));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

async function main() {
  const { target, json } = parseArgs(process.argv.slice(2));
  if (!target) {
    console.error('Usage: node audit-nds.mjs <url-or-file-or-dir> [--json]');
    process.exit(2);
  }

  const findings = [];

  if (/^https?:\/\//i.test(target)) {
    if (target.startsWith('http://')) {
      addFinding(
        findings,
        'Blocker',
        'Security & Trust',
        target,
        'Target URL uses plain HTTP instead of HTTPS.',
        'Serve the site over HTTPS with a valid TLS certificate and HTTP -> HTTPS redirect.',
      );
    }

    try {
      const res = await fetch(target, {
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        addFinding(
          findings,
          'Major',
          'Security & Trust',
          target,
          `HTTP request returned status ${res.status}.`,
          'Verify public availability and HTTP 200 response for the portal homepage.',
        );
      }
      const html = await res.text();
      auditHtml(html, target, findings);
    } catch (err) {
      const msg = err?.cause?.message || err?.message || String(err);
      addFinding(
        findings,
        'Blocker',
        'Security & Trust',
        target,
        `Failed TLS/HTTPS or network fetch: ${msg}`,
        'Provision a valid TLS certificate and verify public DNS/HTTPS reachability.',
      );
    }
  } else {
    const stat = await fs.stat(target);
    const files = stat.isDirectory() ? await walkFiles(target) : [target];
    for (const file of files) {
      const rel = path.relative(process.cwd(), file) || file;
      const ext = path.extname(file).toLowerCase();
      if (ext === '.css') {
        auditCssText(await fs.readFile(file, 'utf8'), rel, findings);
      } else if (ext === '.html' || ext === '.htm') {
        auditHtml(await fs.readFile(file, 'utf8'), rel, findings);
      } else if (ext === '.tsx' || ext === '.jsx') {
        auditReactFile(await fs.readFile(file, 'utf8'), rel, findings);
      }
    }
  }

  const summary = {
    blockers: findings.filter((f) => f.severity === 'Blocker').length,
    majors: findings.filter((f) => f.severity === 'Major').length,
    minors: findings.filter((f) => f.severity === 'Minor').length,
    total: findings.length,
  };

  if (json) {
    console.log(JSON.stringify({ target, summary, findings }, null, 2));
  } else {
    console.log(`# NDS Audit Report: ${target}\n`);
    console.log(
      `- **Blockers:** ${summary.blockers}\n- **Majors:** ${summary.majors}\n- **Minors:** ${summary.minors}\n- **Total Findings:** ${summary.total}\n`,
    );
    if (findings.length === 0) {
      console.log('No automated defects found. Run `@nigerian-design-system/a11y-tests` (`checkRendered` + `nds-contrast`) for full axe and contrast verification.');
    } else {
      console.log('| Severity | Pillar | Location | Issue | Suggested NDS Fix |');
      console.log('|---|---|---|---|---|');
      for (const f of findings) {
        console.log(`| ${f.severity} | ${f.pillar} | \`${f.location}\` | ${f.message} | ${f.replacement} |`);
      }
    }
  }

  process.exit(summary.blockers > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
