import type { ReactNode } from 'react';
import { withBase } from '../site/basePath';

export type StoryStepItem = {
  title: string;
  description: string;
  icon?: ReactNode;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type StoryStepsProps = {
  id?: string;
  heading: string;
  intro?: string;
  steps: StoryStepItem[];
};

export function StorySteps({ id = 'steps', heading, intro, steps }: StoryStepsProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="nds-patterns-section nds-patterns-section--subtle nds-patterns-steps"
    >
      <div className="nds-container">
        <header className="nds-patterns-section-header" data-animate="reveal">
          <h2 id={headingId} className="nds-patterns-section-title">
            {heading}
          </h2>
          {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
        </header>
        <ol className="nds-patterns-steps__list" data-animate="stagger">
          {steps.map((step, index) => (
            <li key={step.title} className="nds-patterns-steps__item" data-animate-item="">
              <div className="nds-patterns-steps__head">
                <span className="nds-patterns-steps__marker" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {step.icon ? (
                  <span className="nds-patterns-steps__icon" aria-hidden="true">
                    {step.icon}
                  </span>
                ) : null}
              </div>
              {step.image ? (
                <img
                  src={withBase(step.image.src)}
                  alt={step.image.alt}
                  width={step.image.width}
                  height={step.image.height}
                  loading="lazy"
                  decoding="async"
                  className="nds-patterns-steps__img"
                />
              ) : null}
              <h3 className="nds-patterns-steps__title">{step.title}</h3>
              <p className="nds-patterns-steps__description">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
