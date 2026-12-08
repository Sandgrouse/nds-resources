import type { ComponentType } from 'react';
import type { PageShellProps } from '../patterns';

export type TemplateShellConfig = Omit<PageShellProps, 'children'>;

export type TemplateServiceStub = {
  slug: string;
  title: string;
  summary: string;
  department?: string;
  requirements?: string[];
};

export type TemplateMeta = {
  slug: string;
  name: string;
  organisation: string;
  summary: string;
  thumbnail: string;
  tags: string[];
  sourcePath: string;
  shell: TemplateShellConfig;
  services: TemplateServiceStub[];
  load: () => Promise<{ default: ComponentType }>;
};
