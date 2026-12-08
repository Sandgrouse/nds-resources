import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../../App';
import { templates } from '../../templates/registry';

describe('Showcase routing', () => {
  it('renders NotFound for unknown template slugs', () => {
    render(
      <MemoryRouter initialEntries={['/templates/does-not-exist']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
  });

  it('renders NotFound for unknown service tasks', () => {
    render(
      <MemoryRouter initialEntries={['/templates/fctwb-home/service/not-a-service']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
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
