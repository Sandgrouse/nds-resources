import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import { PageShell } from '../PageShell';

const baseProps = {
  organisation: {
    type: 'ministry' as const,
    name: 'Federal Ministry of Test',
    href: '/',
    homeLabel: 'Home',
  },
  navigationItems: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
  ],
  footer: {
    organisation: {
      href: '/',
      logoSrc: '/images/coat-of-arms.png',
      name: 'Federal Ministry of Test',
    },
    legal: [{ type: 'link' as const, href: '#privacy', label: 'Privacy' }],
    copyright: '© 2026 Federal Ministry of Test',
  },
};

describe('PageShell', () => {
  it('renders skip link as first link, main#main-content, and contentinfo footer', async () => {
    const { container } = render(
      <PageShell {...baseProps}>
        <h1>Page title</h1>
      </PageShell>,
    );

    const links = container.querySelectorAll('a');
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', '#main-content');

    const main = container.querySelector('main#main-content');
    expect(main).toBeInTheDocument();

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const results = await axe(container, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });

  it('switches Header to mobile mode when media query matches', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const { container } = render(
        <PageShell {...baseProps}>
          <h1>Mobile view</h1>
        </PageShell>,
      );

      expect(container.querySelector('.nds-header--mobile')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
