import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { HeroSection } from '../HeroSection';
import { ImpactFigures } from '../ImpactFigures';
import { StorySteps } from '../StorySteps';
import { LeadershipSection } from '../LeadershipSection';
import { OfficeLocation } from '../OfficeLocation';

const axeOpts = { rules: { 'color-contrast': { enabled: false } } };

describe('Remaining patterns smoke + axe checks', () => {
  it('HeroSection renders single h1 and actions', async () => {
    const { container } = render(
      <HeroSection
        eyebrow="Ministry"
        title="Feeding Nigeria"
        lead="Supporting farmers nationwide."
        image={{ src: '/hero.webp', alt: 'Farmer in maize field', width: 1600, height: 900 }}
        actions={[{ label: 'Find a programme', href: '#programmes' }]}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Feeding Nigeria' })).toBeInTheDocument();
    expect(await axe(container, axeOpts)).toHaveNoViolations();
  });

  it('ImpactFigures renders heading, figures, and source', async () => {
    const { container } = render(
      <ImpactFigures
        heading="By the numbers"
        figures={[
          { value: '1.2M', label: 'farmers reached' },
          { value: '42', label: 'seed varieties' },
        ]}
        source="Sample data for demonstration."
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'By the numbers' })).toBeInTheDocument();
    expect(container).toHaveTextContent('Sample data for demonstration.');
    expect(await axe(container, axeOpts)).toHaveNoViolations();
  });

  it('StorySteps renders ordered steps', async () => {
    const { container } = render(
      <StorySteps
        heading="Save water at home"
        steps={[
          { title: 'Fix dripping taps', description: 'Check washers monthly.' },
          { title: 'Turn off while brushing', description: 'Save litres every day.' },
        ]}
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Save water at home' })).toBeInTheDocument();
    expect(container.querySelectorAll('ol li')).toHaveLength(2);
    expect(await axe(container, axeOpts)).toHaveNoViolations();
  });

  it('LeadershipSection renders heading and initials fallback when no photo', async () => {
    const { container } = render(
      <LeadershipSection
        heading="Our leadership"
        people={[{ name: 'Ada Okafor', role: 'Permanent Secretary', badge: 'Ministry' }]}
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Our leadership' })).toBeInTheDocument();
    expect(container).toHaveTextContent('AO');
    expect(await axe(container, axeOpts)).toHaveNoViolations();
  });

  it('OfficeLocation renders contact heading and directions link', async () => {
    const { container } = render(
      <OfficeLocation
        heading="Head office"
        directionsHref="https://maps.google.com/?q=Abuja"
        contact={{
          email: { href: 'mailto:info@example.gov.ng', label: 'info@example.gov.ng' },
          phones: [{ href: 'tel:+2348059710600', label: '+234 805 971 0600' }],
          addresses: [{ region: 'Abuja FCT', lines: 'Area 3, Garki, Abuja' }],
          openingHours: 'Monday to Friday, 8am to 4pm',
        }}
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Head office' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get directions/i })).toHaveAttribute(
      'href',
      'https://maps.google.com/?q=Abuja',
    );
    expect(await axe(container, axeOpts)).toHaveNoViolations();
  });
});
