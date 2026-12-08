import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { FaqSection } from '../FaqSection';

describe('FaqSection', () => {
  it('links accordion triggers to panels via aria-controls and toggles on click', async () => {
    const { container } = render(
      <FaqSection
        idPrefix="test-faq"
        heading="Frequently asked questions"
        items={[
          { question: 'How do I apply?', answer: 'Submit your details online.' },
          { question: 'How long does it take?', answer: 'Within 5 working days.' },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Frequently asked questions' })).toBeInTheDocument();

    const firstTrigger = screen.getByRole('button', { name: /How do I apply/i });
    const secondTrigger = screen.getByRole('button', { name: /How long does it take/i });

    expect(firstTrigger).toHaveAttribute('aria-controls', 'test-faq-panel-0');
    expect(container.querySelector('#test-faq-panel-0')).toBeInTheDocument();

    expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(secondTrigger);
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'true');

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results).toHaveNoViolations();
  });
});
