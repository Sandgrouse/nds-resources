import { withBase, withBaseSrcSet } from '../site/basePath';

export type InfographicCallout = {
  value: string;
  label: string;
  detail?: string;
  x: number;
  y: number;
  align?: 'left' | 'right' | 'center';
  tone?: 'accent' | 'dark' | 'light';
};

export type InfographicImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
};

export type InfographicFigureProps = {
  image: InfographicImage;
  callouts: InfographicCallout[];
  source: string;
  priority?: boolean;
  sizes?: string;
};

export type PhotoInfographicProps = {
  id: string;
  heading: string;
  intro?: string;
  headline?: { value: string; label: string };
  image: InfographicImage;
  callouts: InfographicCallout[];
  source: string;
  layout?: 'stacked' | 'split';
};

export function InfographicFigure({
  image,
  callouts,
  source,
  priority = false,
  sizes = '(min-width: 1024px) 1200px, 100vw',
}: InfographicFigureProps) {
  return (
    <figure className="nds-patterns-infographic__figure">
      <div className="nds-patterns-infographic__canvas">
        <div
          className="nds-patterns-infographic__media"
          style={{ aspectRatio: `${image.width} / ${image.height}` }}
          aria-hidden="true"
        >
          <img
            src={withBase(image.src)}
            srcSet={withBaseSrcSet(image.srcSet)}
            sizes={sizes}
            width={image.width}
            height={image.height}
            alt=""
            loading={priority ? undefined : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            className="nds-patterns-infographic__img"
          />
        </div>

        <ul className="nds-patterns-infographic__callouts">
          {callouts.map((callout) => {
            const align = callout.align ?? 'center';
            const tone = callout.tone ?? 'accent';
            return (
              <li
                key={`${callout.label}-${callout.x}-${callout.y}`}
                className={`nds-patterns-infographic__callout nds-patterns-infographic__callout--align-${align} nds-patterns-infographic__callout--tone-${tone}`}
                style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
              >
                <span className="nds-patterns-infographic__dot" aria-hidden="true" />
                <div className="nds-patterns-infographic__box">
                  <span className="nds-patterns-infographic__value">{callout.value}</span>
                  <span className="nds-patterns-infographic__label">{callout.label}</span>
                  {callout.detail ? (
                    <span className="nds-patterns-infographic__detail">{callout.detail}</span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="nds-patterns-infographic__source">{source}</figcaption>
    </figure>
  );
}

export function PhotoInfographic({
  id,
  heading,
  intro,
  headline,
  image,
  callouts,
  source,
  layout = 'stacked',
}: PhotoInfographicProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`nds-patterns-section nds-patterns-infographic nds-patterns-infographic--${layout}`}
      data-animate="infographic"
    >
      <div className="nds-container">
        <div className="nds-patterns-infographic__grid">
          <div className="nds-patterns-infographic__header" data-animate="reveal">
            <h2 id={headingId} className="nds-patterns-section-title">
              {heading}
            </h2>
            {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
            {headline ? (
              <p className="nds-patterns-infographic__headline">
                <span className="nds-patterns-infographic__headline-value">{headline.value}</span>
                <span className="nds-patterns-infographic__headline-label">{headline.label}</span>
              </p>
            ) : null}
          </div>

          <InfographicFigure
            image={image}
            callouts={callouts}
            source={source}
            sizes={
              layout === 'split' ? '(min-width: 1024px) 62vw, 100vw' : '(min-width: 1024px) 1200px, 100vw'
            }
          />
        </div>
      </div>
    </section>
  );
}
