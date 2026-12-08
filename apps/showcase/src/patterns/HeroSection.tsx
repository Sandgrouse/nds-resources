import type { ReactNode } from 'react';
import { Button, type ButtonVariant } from '@nigerian-design-system/react';

export type HeroImage = {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
};

export type HeroAction = {
  label: string;
  href: string;
  variant?: ButtonVariant;
};

export type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  lead: string;
  image: HeroImage;
  actions?: HeroAction[];
  children?: ReactNode;
  tone?: 'overlay' | 'split';
};

export function HeroSection({
  eyebrow,
  title,
  lead,
  image,
  actions = [],
  children,
  tone = 'overlay',
}: HeroSectionProps) {
  if (tone === 'split') {
    return (
      <section className="nds-patterns-hero nds-patterns-hero--split" aria-labelledby="hero-heading">
        <div className="nds-container nds-patterns-hero__split-grid">
          <div className="nds-patterns-hero__content">
            {eyebrow ? <p className="nds-patterns-eyebrow">{eyebrow}</p> : null}
            <h1 id="hero-heading" className="nds-patterns-hero__title">
              {title}
            </h1>
            <p className="nds-patterns-hero__lead">{lead}</p>
            {actions.length > 0 ? (
              <div className="nds-patterns-hero__actions">
                {actions.map((action) => (
                  <Button
                    key={action.href + action.label}
                    href={action.href}
                    variant={action.variant ?? 'primary'}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            ) : null}
            {children ? <div className="nds-patterns-hero__extra">{children}</div> : null}
          </div>
          <div className="nds-patterns-hero__media">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt={image.alt}
              width={image.width}
              height={image.height}
              fetchPriority="high"
              decoding="async"
              className="nds-patterns-hero__img"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="nds-patterns-hero nds-patterns-hero--overlay" aria-labelledby="hero-heading">
      <div className="nds-patterns-hero__backdrop">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="100vw"
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          decoding="async"
          className="nds-patterns-hero__bg-img"
        />
        <div className="nds-patterns-hero__scrim" aria-hidden="true" />
      </div>
      <div className="nds-container nds-patterns-hero__overlay-inner">
        <div className="nds-patterns-hero__overlay-copy">
          {eyebrow ? <p className="nds-patterns-eyebrow nds-patterns-eyebrow--inverse">{eyebrow}</p> : null}
          <h1 id="hero-heading" className="nds-patterns-hero__title nds-patterns-hero__title--inverse">
            {title}
          </h1>
          <p className="nds-patterns-hero__lead nds-patterns-hero__lead--inverse">{lead}</p>
          {actions.length > 0 ? (
            <div className="nds-patterns-hero__actions">
              {actions.map((action) => (
                <Button
                  key={action.href + action.label}
                  href={action.href}
                  variant={action.variant ?? 'primary'}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
          {children ? <div className="nds-patterns-hero__extra">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
