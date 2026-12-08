import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { TaskGrid } from '../TaskGrid';

describe('TaskGrid', () => {
  it('renders N task card links with expected hrefs', async () => {
    const { container } = render(
      <TaskGrid
        heading="How can we help?"
        tasks={[
          { title: 'Pay a bill', description: 'Settle your water bill online.', href: '/service/pay-bill' },
          { title: 'Report a leak', description: 'Alert the maintenance desk.', href: '/service/report-leak' },
          { title: 'Apply for a meter', description: 'Request a new installation.', href: '/service/apply-meter' },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'How can we help?' })).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAttribute('href', '/service/pay-bill');
    expect(links[1]).toHaveAttribute('href', '/service/report-leak');
    expect(links[2]).toHaveAttribute('href', '/service/apply-meter');

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
