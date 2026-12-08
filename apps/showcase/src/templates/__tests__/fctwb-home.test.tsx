import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import FctwbHomePage from '../fctwb-home/Page';

describe('FCT Water Board template (fctwb-home)', () => {
  it('renders single h1, tel: emergency banner, 6 service task links, valid images, and passes axe', async () => {
    const { container } = render(<FctwbHomePage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Clean water for every home in the FCT');

    const emergencyBanner = screen.getByRole('region', { name: 'Site announcement' });
    const telLink = emergencyBanner.querySelector('a[href^="tel:"]');
    expect(telLink).toHaveAttribute('href', 'tel:+2348059710600');

    const taskLinks = container.querySelectorAll('#tasks a[href^="/templates/fctwb-home/service/"]');
    expect(taskLinks).toHaveLength(6);

    const contentImgs = Array.from(container.querySelectorAll('img')).filter(
      (img) => !img.closest('.nds-lockup') && !img.closest('.nds-footer'),
    );
    expect(contentImgs.length).toBeGreaterThan(0);
    contentImgs.forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
      // NDS Card renders its own <img> without width/height props; verify dimensions on pattern images
      if (!img.classList.contains('nds-card__image')) {
        expect(Number(img.getAttribute('width'))).toBeGreaterThan(0);
        expect(Number(img.getAttribute('height'))).toBeGreaterThan(0);
      }
    });

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
