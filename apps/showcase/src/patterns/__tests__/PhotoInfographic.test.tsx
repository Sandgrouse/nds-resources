import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { PhotoInfographic } from '../PhotoInfographic';

describe('PhotoInfographic', () => {
  it('renders h2 heading, semantic callout list, empty alt image, and source figcaption', async () => {
    const { container } = render(
      <PhotoInfographic
        id="test-info"
        heading="How our land feeds the nation"
        headline={{ value: '34 million', label: 'hectares of arable land' }}
        image={{ src: '/templates/fmafs-home/info-farmland-pie-1600.webp', width: 1600, height: 1200 }}
        callouts={[
          { value: '38%', label: 'Cassava', detail: '60 million tonnes', x: 25, y: 40, tone: 'accent' },
          { value: '24%', label: 'Maize', x: 60, y: 55, tone: 'dark' },
        ]}
        source="Sample data for demonstration — replace with official figures."
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'How our land feeds the nation' })).toBeInTheDocument();

    const items = container.querySelectorAll('ul li');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('38%');
    expect(items[0]).toHaveTextContent('Cassava');
    expect(items[0]).toHaveStyle({ left: '25%' });

    const img = container.querySelector('img');
    expect(img).toHaveAttribute('alt', '');

    const figcaption = container.querySelector('figcaption');
    expect(figcaption).toHaveTextContent('Sample data for demonstration');

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
