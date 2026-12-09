import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import FctwbHomePage from '../fctwb-home/Page';

describe('FCT Water Board template (fctwb-home)', () => {
  it('renders single h1, 2 PhotoInfographics, interactive workbench, dedicated app & about sections, photography, and passes axe', async () => {
    const { container } = render(<FctwbHomePage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Clean water for every home in the FCT');

    const emergencyBanner = screen.getByRole('region', { name: 'Site announcement' });
    const telLink = emergencyBanner.querySelector('a[href^="tel:"]');
    expect(telLink).toHaveAttribute('href', 'tel:+2348059710600');

    const heroFigures = container.querySelectorAll('figure.nds-patterns-infographic__figure');
    expect(heroFigures).toHaveLength(2);
    expect(heroFigures[0].querySelectorAll('ul li')).toHaveLength(5);
    expect(heroFigures[1].querySelectorAll('ul li')).toHaveLength(5);

    const taskLinks = container.querySelectorAll('#tasks a[href^="/templates/fctwb-home/service/"]');
    expect(taskLinks).toHaveLength(6);
    expect(container.querySelectorAll('#tasks .nds-patterns-task-icon svg')).toHaveLength(6);

    // Interactive workbench checks
    const workbench = container.querySelector('#self-service');
    expect(workbench).toHaveTextContent('26 m³');
    expect(workbench).toHaveTextContent('₦5,310');

    const prevInput = screen.getByLabelText(/Previous meter reading/i);
    const currInput = screen.getByLabelText(/Current meter reading/i);
    fireEvent.change(prevInput, { target: { value: '100' } });
    fireEvent.change(currInput, { target: { value: '120' } });
    expect(workbench).toHaveTextContent('20 m³');

    fireEvent.click(screen.getByRole('tab', { name: /Apply for a water meter/i }));
    expect(screen.getByLabelText(/Applicant first name/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Validate account or RRR/i }));
    expect(workbench).toHaveTextContent('FCT-042891');

    // Return to calculator tab cleanly before finishing
    fireEvent.click(screen.getByRole('tab', { name: /Water consumption calculator/i }));

    expect(container.querySelectorAll('#services img')).toHaveLength(6);
    expect(container.querySelectorAll('#impact .nds-patterns-impact-card img')).toHaveLength(4);
    expect(container.querySelectorAll('#mobile-app .fctwb-app-showcase__img')).toHaveLength(1);
    expect(container.querySelectorAll('#mobile-app .fctwb-app-btn-label svg')).toHaveLength(2);

    const aboutSection = container.querySelector('#about');
    expect(aboutSection).toHaveTextContent(/Vision statement/i);
    expect(aboutSection).toHaveTextContent(/Mission statement/i);

    expect(container.querySelectorAll('#leadership img')).toHaveLength(3);
    expect(container.querySelectorAll('#news img')).toHaveLength(3);
    expect(container.querySelectorAll('#save-water .nds-patterns-steps__icon svg')).toHaveLength(4);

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
      if (!img.classList.contains('nds-card__image') && !img.classList.contains('nds-person-card__photo')) {
        expect(Number(img.getAttribute('width'))).toBeGreaterThan(0);
        expect(Number(img.getAttribute('height'))).toBeGreaterThan(0);
      }
    });

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
