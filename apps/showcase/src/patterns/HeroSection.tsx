import type { ReactNode } from 'react';
import { Button, type ButtonVariant } from '@nigerian-design-system/react';
import { withBase, withBaseSrcSet } from '../site/basePath';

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
  stat?: { value: string; label: string };
  image?: HeroImage;
  visual?: ReactNode;
  actions?: HeroAction[];
  children?: ReactNode;
  tone?: 'overlay' | 'split';
};

export function HeroSection({
  eyebrow,
  title,
  lead,
  stat,
  image,
  visual,
  actions = [],
  children,
  tone = 'overlay',
}: HeroSectionProps) {
  if (tone === 'split') {
    return (
      <section className="nds-patterns-hero nds-patterns-hero--split" aria-labelledby="hero-heading" data-animate="hero">
        <div
          className={
            visual
              ? 'nds-container nds-patterns-hero__split-grid nds-patterns-hero__split-grid--visual'
              : 'nds-container nds-patterns-hero__split-grid'
          }
        >
          <div className="nds-patterns-hero__content">
            {eyebrow ? (
              <p className="nds-patterns-hero__badge" data-hero-support="">
                {eyebrow}
              </p>
            ) : null}
            <h1 id="hero-heading" className="nds-patterns-hero__title" data-hero-lead="">
              {title}
            </h1>
            <p className="nds-patterns-hero__lead" data-hero-support="">
              {lead}
            </p>
            {stat ? (
              <div className="nds-patterns-hero__stat" data-hero-support="">
                <span className="nds-patterns-hero__stat-value">{stat.value}</span>
                <span className="nds-patterns-hero__stat-label">{stat.label}</span>
              </div>
            ) : null}
            {actions.length > 0 ? (
              <div className="nds-patterns-hero__actions" data-hero-support="">
                {actions.map((action) => (
                  <Button
                    key={action.href + action.label}
                    href={withBase(action.href)}
                    variant={action.variant ?? 'primary'}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            ) : null}
            {children ? (
              <div className="nds-patterns-hero__extra" data-hero-support="">
                {children}
              </div>
            ) : null}
          </div>
          {visual ? (
            <div className="nds-patterns-hero__visual" data-hero-visual="">
              {visual}
            </div>
          ) : image ? (
            <div className="nds-patterns-hero__media" data-hero-visual="">
              <img
                src={withBase(image.src)}
                srcSet={withBaseSrcSet(image.srcSet)}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={image.alt}
                width={image.width}
                height={image.height}
                fetchPriority="high"
                decoding="async"
                className="nds-patterns-hero__img"
              />
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="nds-patterns-hero nds-patterns-hero--overlay" aria-labelledby="hero-heading" data-animate="hero">
      {image ? (
        <div className="nds-patterns-hero__backdrop">
          <img
            src={withBase(image.src)}
            srcSet={withBaseSrcSet(image.srcSet)}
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
      ) : null}
      <div className="nds-container nds-patterns-hero__overlay-inner">
        <div className="nds-patterns-hero__overlay-copy">
          {eyebrow ? (
            <p className="nds-patterns-hero__badge nds-patterns-hero__badge--inverse" data-hero-support="">
              {eyebrow}
            </p>
          ) : null}
          <h1 id="hero-heading" className="nds-patterns-hero__title nds-patterns-hero__title--inverse" data-hero-lead="">
            {title}
          </h1>
          <p className="nds-patterns-hero__lead nds-patterns-hero__lead--inverse" data-hero-support="">
            {lead}
          </p>
          {actions.length > 0 ? (
            <div className="nds-patterns-hero__actions" data-hero-support="">
              {actions.map((action) => (
                <Button
                  key={action.href + action.label}
                  href={withBase(action.href)}
                  variant={action.variant ?? 'primary'}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
          {children ? (
            <div className="nds-patterns-hero__extra" data-hero-support="">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
