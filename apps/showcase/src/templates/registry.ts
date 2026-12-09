import { fmafsServices, fmafsShell } from './fmafs-home/content';
import { fctwbServices, fctwbShell } from './fctwb-home/content';
import type { TemplateMeta } from './types';

export const templates: TemplateMeta[] = [
  {
    slug: 'fmafs-home',
    name: 'Federal Ministry of Agriculture and Food Security',
    organisation: 'FMAFS',
    summary:
      'Data-led ministry homepage with photoreal 3D farmland and crop infographics, audience task cards, flagship programmes, and news.',
    thumbnail: '/templates/fmafs-home/info-farmland-pie-800.webp',
    tags: ['Ministry', 'Data storytelling', 'PhotoInfographic'],
    sourcePath: 'apps/showcase/src/templates/fmafs-home',
    shell: fmafsShell,
    services: fmafsServices,
    load: () => import('./fmafs-home/Page'),
  },
  {
    slug: 'fctwb-home',
    name: 'FCT Water Board',
    organisation: 'FCTWB',
    summary:
      'Task-first utility portal with a 24/7 emergency hotline banner, hero quick-task bar, 6 citizen self-service entry points, and district supply status.',
    thumbnail: '/templates/fctwb-home/info-water-system-800.webp',
    tags: ['Utility', 'Data storytelling', 'PhotoInfographic'],
    sourcePath: 'apps/showcase/src/templates/fctwb-home',
    shell: fctwbShell,
    services: fctwbServices,
    load: () => import('./fctwb-home/Page'),
  },
];

export function getTemplate(slug: string): TemplateMeta | undefined {
  return templates.find((t) => t.slug === slug);
}
