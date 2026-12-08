import { useState, type MouseEvent, type ReactNode } from 'react';
import { Accordion } from '@nigerian-design-system/react';

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

export type FaqSectionProps = {
  id?: string;
  heading: string;
  intro?: string;
  supportPrompt?: ReactNode;
  items: FaqItem[];
  idPrefix: string;
};

export function FaqSection({
  id = 'faq',
  heading,
  intro,
  supportPrompt,
  items,
  idPrefix,
}: FaqSectionProps) {
  const headingId = `${idPrefix}-title`;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleGroupClick = (index: number) => (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('.nds-accordion__trigger')) {
      setOpenIndex((prev) => (prev === index ? null : index));
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="nds-patterns-section nds-patterns-section--subtle"
    >
      <div className="nds-container">
        <div className="nds-patterns-faq">
          <div className="nds-patterns-faq__intro">
            <h2 className="nds-patterns-section-title" id={headingId}>
              {heading}
            </h2>
            {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
            {supportPrompt ? <div className="nds-patterns-faq__support">{supportPrompt}</div> : null}
          </div>
          <div className="nds-patterns-faq__main">
            <div className="nds-accordion-group">
              {items.map((item, index) => (
                <div key={`${idPrefix}-${item.question}`} onClick={handleGroupClick(index)}>
                  <Accordion
                    title={item.question}
                    // AccordionProps omits children/className but not HTMLAttributes.content (string)
                    content={item.answer as string}
                    open={openIndex === index}
                    headingLevel={3}
                    triggerId={`${idPrefix}-trigger-${index}`}
                    panelId={`${idPrefix}-panel-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
