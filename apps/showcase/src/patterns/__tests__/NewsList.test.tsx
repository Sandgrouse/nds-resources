import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { NewsList } from '../NewsList';

describe('NewsList', () => {
  it('renders time element with ISO dateTime and Nigerian formatted date', async () => {
    const { container } = render(
      <NewsList
        heading="Latest news"
        items={[
          {
            title: 'EU–Nigeria twinning project reviews progress',
            date: '2026-12-04',
            summary: 'Stakeholders met in Abuja to review progress.',
            href: '#news-1',
            tag: 'Press release',
          },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Latest news' })).toBeInTheDocument();
    const timeEl = container.querySelector('time');
    expect(timeEl).toHaveAttribute('dateTime', '2026-12-04');
    expect(timeEl).toHaveTextContent('4 December 2026');

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
