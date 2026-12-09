import type { ReactNode } from 'react';
import { KeyFigures } from '@nigerian-design-system/react';
import { withBase, withBaseSrcSet } from '../site/basePath';
import type { HeroImage } from './HeroSection';

export type ImpactFigureItem = {
  value: string;
  label: string;
  illustration?: ReactNode;
  image?: {
    src: string;
    width: number;
    height: number;
  };
};

export type ImpactFiguresProps = {
  id?: string;
  heading: string;
  intro?: string;
  figures: ImpactFigureItem[];
  source: string;
  backgroundImage?: HeroImage;
};

export function ImpactFigures({
  id = 'impact-figures',
  heading,
  intro,
  figures,
  source,
  backgroundImage,
}: ImpactFiguresProps) {
  const headingId = `${id}-heading`;
  const hasVisuals = figures.some((fig) => Boolean(fig.image || fig.illustration));

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={
        backgroundImage
          ? 'nds-patterns-section nds-patterns-impact nds-patterns-impact--with-bg'
          : 'nds-patterns-section nds-patterns-section--subtle nds-patterns-impact'
      }
    >
      {backgroundImage ? (
        <div className="nds-patterns-impact__backdrop" aria-hidden="true">
          <img
            src={withBase(backgroundImage.src)}
            srcSet={withBaseSrcSet(backgroundImage.srcSet)}
            sizes="100vw"
            alt=""
            width={backgroundImage.width}
            height={backgroundImage.height}
            loading="lazy"
            decoding="async"
            className="nds-patterns-impact__bg-img"
          />
          <div className="nds-patterns-impact__scrim" />
        </div>
      ) : null}
      <div className="nds-container nds-patterns-impact__inner">
        <header className="nds-patterns-section-header" data-animate="reveal">
          <h2 id={headingId} className="nds-patterns-section-title">
            {heading}
          </h2>
          {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
        </header>

        {hasVisuals ? (
          <div className="nds-patterns-impact-cards-wrap">
            <ul className="nds-patterns-impact-cards" data-animate="stagger">
              {figures.map((fig) => (
                <li key={fig.label} className="nds-patterns-impact-card" data-animate-item="">
                  <div className="nds-patterns-impact-card__copy">
                    <span className="nds-patterns-impact-card__value">{fig.value}</span>
                    <span className="nds-patterns-impact-card__label">{fig.label}</span>
                  </div>
                  {fig.image ? (
                    <div className="nds-patterns-impact-card__art" aria-hidden="true">
                      <img
                        src={withBase(fig.image.src)}
                        alt=""
                        width={fig.image.width}
                        height={fig.image.height}
                        loading="lazy"
                        decoding="async"
                        className="nds-patterns-impact-card__img"
                      />
                    </div>
                  ) : fig.illustration ? (
                    <div className="nds-patterns-impact-card__art" aria-hidden="true">
                      {fig.illustration}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="nds-key-figures__source">{source}</p>
          </div>
        ) : (
          <KeyFigures
            align="left"
            countUp={false}
            items={figures.map((fig) => (
              <li key={fig.label} className="nds-key-figures__item">
                <span className="nds-sr-only">
                  {fig.value} {fig.label}
                </span>
                <p className="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">
                  {fig.value}
                </p>
                <p className="nds-key-figures__label" aria-hidden="true">
                  {fig.label}
                </p>
              </li>
            ))}
            source={<p className="nds-key-figures__source">{source}</p>}
          />
        )}
      </div>
    </section>
  );
}
