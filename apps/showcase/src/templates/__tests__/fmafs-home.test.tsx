import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import FmafsHomePage from '../fmafs-home/Page';

describe('FMAFS template (fmafs-home)', () => {
  it('renders single h1, 3 PhotoInfographics, illustrated impact & tasks, sample data label, 4 news times, valid images, and passes axe', async () => {
    const { container } = render(<FmafsHomePage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Feeding Nigeria, growing prosperity');

    const figures = container.querySelectorAll('figure.nds-patterns-infographic__figure');
    expect(figures).toHaveLength(3);
    expect(figures[0].querySelectorAll('ul li')).toHaveLength(5);
    expect(figures[1].querySelectorAll('ul li')).toHaveLength(5);
    expect(figures[2].querySelectorAll('ul li')).toHaveLength(5);

    figures.forEach((fig, index) => {
      const img = fig.querySelector('img');
      expect(img).toHaveAttribute('alt', '');
      if (index === 0) {
        expect(img).toHaveAttribute('fetchpriority', 'high');
      } else {
        expect(img).toHaveAttribute('loading', 'lazy');
      }
      expect(Number(img?.getAttribute('width'))).toBeGreaterThan(0);
      expect(Number(img?.getAttribute('height'))).toBeGreaterThan(0);
    });

    const impact = container.querySelector('#impact');
    expect(impact).toHaveTextContent(/Sample data/i);
    expect(impact?.querySelectorAll('.nds-patterns-impact-card img')).toHaveLength(4);

    const taskImages = container.querySelectorAll('#tasks img');
    expect(taskImages).toHaveLength(4);

    expect(container.querySelectorAll('#programmes img')).toHaveLength(3);
    expect(container.querySelectorAll('#news img')).toHaveLength(4);
    expect(container.querySelectorAll('#leadership img')).toHaveLength(3);

    const newsTimes = container.querySelectorAll('#news time');
    expect(newsTimes).toHaveLength(4);

    const nonInfographicImgs = Array.from(container.querySelectorAll('img')).filter(
      (img) =>
        !img.closest('figure.nds-patterns-infographic__figure') &&
        !img.closest('.nds-patterns-impact-card__art') &&
        !img.closest('.nds-lockup') &&
        !img.closest('.nds-footer'),
    );
    nonInfographicImgs.forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
    });

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
