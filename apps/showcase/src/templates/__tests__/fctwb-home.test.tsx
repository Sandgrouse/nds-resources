import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import FctwbHomePage from '../fctwb-home/Page';

describe('FCT Water Board template (fctwb-home)', () => {
  it('renders single h1, tel: emergency banner, 6 task icons, 6 service photos, illustrated impact, app icons, and passes axe', async () => {
    const { container } = render(<FctwbHomePage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Clean water for every home in the FCT');

    const emergencyBanner = screen.getByRole('region', { name: 'Site announcement' });
    const telLink = emergencyBanner.querySelector('a[href^="tel:"]');
    expect(telLink).toHaveAttribute('href', 'tel:+2348059710600');

    const taskLinks = container.querySelectorAll('#tasks a[href^="/templates/fctwb-home/service/"]');
    expect(taskLinks).toHaveLength(6);
    expect(container.querySelectorAll('#tasks .nds-patterns-task-icon svg')).toHaveLength(6);

    const heroFigures = container.querySelectorAll('figure.nds-patterns-infographic__figure');
    expect(heroFigures).toHaveLength(1);
    expect(heroFigures[0].querySelectorAll('ul li')).toHaveLength(5);

    const serviceImgs = container.querySelectorAll('#services img');
    expect(serviceImgs).toHaveLength(6);

    expect(container.querySelectorAll('#impact .nds-patterns-impact-card img')).toHaveLength(4);
    expect(container.querySelectorAll('#save-water .nds-patterns-steps__icon svg')).toHaveLength(4);
    expect(container.querySelectorAll('#about .fctwb-app-btn-label svg')).toHaveLength(2);

    const contentImgs = Array.from(container.querySelectorAll('img')).filter(
      (img) =>
        !img.closest('figure.nds-patterns-infographic__figure') &&
        !img.closest('.nds-patterns-impact-card__art') &&
        !img.closest('.nds-lockup') &&
        !img.closest('.nds-footer'),
    );
    expect(contentImgs.length).toBeGreaterThan(0);
    contentImgs.forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
      if (!img.classList.contains('nds-card__image')) {
        expect(Number(img.getAttribute('width'))).toBeGreaterThan(0);
        expect(Number(img.getAttribute('height'))).toBeGreaterThan(0);
      }
    });

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
