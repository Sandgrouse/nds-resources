import { Card, Link } from '@nigerian-design-system/react';
import { withBase } from '../site/basePath';
import { formatNigeriaDate } from './dates';

export type NewsItem = {
  title: string;
  date: string;
  summary?: string;
  href: string;
  tag?: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

export type NewsListProps = {
  id?: string;
  heading: string;
  intro?: string;
  items: NewsItem[];
  viewAll?: {
    label: string;
    href: string;
  };
};

export function NewsList({ id = 'news', heading, intro, items, viewAll }: NewsListProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="nds-patterns-section nds-patterns-news">
      <div className="nds-container">
        <div className="nds-patterns-section-row" data-animate="reveal">
          <header className="nds-patterns-section-header">
            <h2 id={headingId} className="nds-patterns-section-title">
              {heading}
            </h2>
            {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
          </header>
          {viewAll ? (
            <Link href={withBase(viewAll.href)} standalone size="md">
              {viewAll.label}
            </Link>
          ) : null}
        </div>
        <div className="nds-patterns-card-grid" data-animate="stagger">
          {items.map((item) => (
            <div key={item.href + item.title} className="nds-patterns-card-slot" data-animate-item="">
              <Card
                href={withBase(item.href)}
                title={item.title}
                body={item.summary ?? ''}
                imageSrc={item.image ? withBase(item.image.src) : undefined}
                imageAlt={item.image?.alt}
                headingLevel={3}
                caption={
                  <span className="nds-patterns-news__meta">
                    <time dateTime={item.date}>{formatNigeriaDate(item.date)}</time>
                    {item.tag ? <span className="nds-patterns-news__tag"> · {item.tag}</span> : null}
                  </span>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
