import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function resolveSpecDir() {
  const candidates = [
    path.join(rootDir, 'apps/showcase/node_modules/@nigerian-design-system/component-spec'),
    path.join(rootDir, 'node_modules/@nigerian-design-system/component-spec'),
  ];
  for (const dir of candidates) {
    try {
      await fs.access(dir);
      return dir;
    } catch {
      // try next
    }
  }
  throw new Error('Could not find @nigerian-design-system/component-spec. Run pnpm install first.');
}

function formatAttribute(attr) {
  const req = attr.required ? 'required' : 'optional';
  const def = attr.default !== undefined ? `, default: \`${JSON.stringify(attr.default)}\`` : '';
  const values =
    Array.isArray(attr.allowedValues) && attr.allowedValues.length > 0
      ? ` — allowed: ${attr.allowedValues.map((v) => `\`${v}\``).join(', ')}`
      : '';
  const ariaNote = attr.aria ? ' *(ARIA)*' : '';
  const desc = attr.description ? `: ${attr.description}` : '';
  return `- \`${attr.name}\` (\`${attr.type}\`, ${req}${def})${ariaNote}${values}${desc}`;
}

async function main() {
  const specDir = await resolveSpecDir();
  const files = (await fs.readdir(specDir))
    .filter((f) => f.endsWith('.spec.json'))
    .sort();

  const outLines = [
    '# Nigerian Design System (NDS) — Component Reference',
    '',
    `> Auto-generated from \`@nigerian-design-system/component-spec\` (${files.length} components). Run \`pnpm skills:build\` to regenerate.`,
    '',
  ];

  for (const file of files) {
    const raw = await fs.readFile(path.join(specDir, file), 'utf8');
    const spec = JSON.parse(raw);

    outLines.push(`## \`${spec.name}\``);
    outLines.push('');
    if (spec.description) {
      outLines.push(spec.description);
      outLines.push('');
    }
    outLines.push(`- **HTML template:** \`${spec.template}\``);

    if (Array.isArray(spec.attributes) && spec.attributes.length > 0) {
      outLines.push('');
      outLines.push('### Props & Attributes');
      outLines.push('');
      for (const attr of spec.attributes) {
        outLines.push(formatAttribute(attr));
      }

      const ariaAttrs = spec.attributes.filter((a) => a.aria);
      if (ariaAttrs.length > 0) {
        outLines.push('');
        outLines.push('### Accessibility Notes');
        outLines.push('');
        for (const attr of ariaAttrs) {
          outLines.push(`- \`${attr.name}\`: ${attr.description ?? 'Required for assistive technology.'}`);
        }
      }
    }

    if (Array.isArray(spec.examples) && spec.examples.length > 0) {
      outLines.push('');
      outLines.push(`**Variants / examples:** ${spec.examples.map((e) => `\`${e.id}\``).join(', ')}`);
    }

    outLines.push('');
  }

  const outPath = path.join(rootDir, 'skills/nds-builder/references/components.md');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, outLines.join('\n'), 'utf8');
  console.log(`Generated ${outPath} with ${files.length} component specs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
