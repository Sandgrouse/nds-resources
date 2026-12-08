import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const jsonPath = path.join(rootDir, 'resources/resources.json');
const readmePath = path.join(rootDir, 'resources/README.md');

const START_MARKER = '<!-- resources:start -->';
const END_MARKER = '<!-- resources:end -->';

function escapePipe(text) {
  return String(text).replace(/\|/g, '\\|');
}

function buildTable(items) {
  const lines = [
    '| Resource | Type | Author | License | Description |',
    '|---|---|---|---|---|',
  ];
  for (const item of items) {
    lines.push(
      `| [${escapePipe(item.name)}](${item.url}) | \`${escapePipe(item.type)}\` | ${escapePipe(item.author)} | ${escapePipe(item.license)} | ${escapePipe(item.description)} |`,
    );
  }
  return lines.join('\n');
}

async function main() {
  const items = JSON.parse(await fs.readFile(jsonPath, 'utf8'));
  const table = buildTable(items);

  let existing = '';
  try {
    existing = await fs.readFile(readmePath, 'utf8');
  } catch {
    existing = [
      '# NDS Community Resources',
      '',
      'Curated directory of official Nigerian Design System packages, community templates, Figma kits, AI skills, and developer tools.',
      '',
      'To submit a resource, edit [`resources/resources.json`](resources.json) and run `pnpm resources:render`, or open a resource submission issue.',
      '',
      START_MARKER,
      END_MARKER,
      '',
    ].join('\n');
  }

  const startIdx = existing.indexOf(START_MARKER);
  const endIdx = existing.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing or invalid markers in ${readmePath}`);
  }

  const updated =
    existing.slice(0, startIdx + START_MARKER.length) +
    '\n\n' +
    table +
    '\n\n' +
    existing.slice(endIdx);

  await fs.writeFile(readmePath, updated, 'utf8');
  console.log(`Rendered ${items.length} resources into ${readmePath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
