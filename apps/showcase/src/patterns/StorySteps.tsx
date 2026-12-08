export type StoryStepItem = {
  title: string;
  description: string;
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
        <header className="nds-patterns-section-header">
          <h2 id={headingId} className="nds-patterns-section-title">
            {heading}
          </h2>
          {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
        </header>
        <ol className="nds-patterns-steps__list">
          {steps.map((step, index) => (
            <li key={step.title} className="nds-patterns-steps__item">
              <span className="nds-patterns-steps__marker" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="nds-patterns-steps__title">{step.title}</h3>
              <p className="nds-patterns-steps__description">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
