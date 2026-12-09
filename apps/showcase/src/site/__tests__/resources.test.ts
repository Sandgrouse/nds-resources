import { describe, expect, it } from 'vitest';
import resources from '../../../../../resources/resources.json';

const ALLOWED_TYPES = new Set([
  'official',
  'figma',
  'template',
  'skill',
  'tool',
  'port',
  'article',
]);

describe('Community resources catalog (resources/resources.json)', () => {
  it('contains valid unique entries with required fields and https URLs', () => {
    expect(Array.isArray(resources)).toBe(true);
    expect(resources.length).toBeGreaterThan(0);

    const names = new Set<string>();
    for (const item of resources) {
      expect(typeof item.name).toBe('string');
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(names.has(item.name)).toBe(false);
      names.add(item.name);

      expect(ALLOWED_TYPES.has(item.type)).toBe(true);
      expect(item.url.startsWith('https://')).toBe(true);
      expect(item.author.trim().length).toBeGreaterThan(0);
      expect(item.license.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
    }

    expect(names.has('Nigerian Design System — Community Figma Kit')).toBe(true);
    expect(names.has('0d-fako/nigerian-design-system-skill')).toBe(true);
  });
});
