import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../../App';
import { templates } from '../../templates/registry';

describe('Showcase routing', () => {
  it('renders NotFound for unknown template, skill, and service slugs', () => {
    for (const path of [
      '/templates/does-not-exist',
      '/templates/fctwb-home/service/not-a-service',
      '/skills/does-not-exist',
    ]) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );

      expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
      unmount();
    }
  });

  it('renders skills overview, nds-builder & nds-auditor skill pages, and resources/icons page', () => {
    const cases: Array<[string, RegExp]> = [
      ['/skills', /Agent skills for the Nigerian Design System/i],
      ['/skills/nds-builder', /^nds-builder$/i],
      ['/skills/nds-auditor', /^nds-auditor$/i],
      ['/resources', /Community resource directory/i],
    ];

    for (const [path, headingPattern] of cases) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );

      expect(screen.getByRole('heading', { level: 1, name: headingPattern })).toBeInTheDocument();
      if (path === '/skills') {
        expect(screen.getByRole('heading', { level: 3, name: /nds-auditor/i })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 2, name: /llms\.txt/i })).toBeInTheDocument();
      }
      if (path === '/resources') {
        expect(
          screen.getByRole('heading', { level: 2, name: /Official Nigerian Design System/i }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole('heading', { level: 2, name: /Community templates, skills & tools/i }),
        ).toBeInTheDocument();
      }
      unmount();
    }
  });

  it('lazy-loads each registered template, renders its h1, and keeps skip link first in DOM', async () => {
    for (const tpl of templates) {
      const { container, unmount } = render(
        <MemoryRouter initialEntries={[`/templates/${tpl.slug}`]}>
          <App />
        </MemoryRouter>,
      );

      const h1 = await screen.findByRole('heading', { level: 1 });
      expect(h1).toBeInTheDocument();

      const firstLink = container.querySelector('a');
      expect(firstLink).toHaveAttribute('href', '#main-content');

      unmount();
    }
  });
});
