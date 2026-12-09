import { ArrowRight, Button } from '@nigerian-design-system/react';
import { withBase } from '../site/basePath';

export type LeadershipPerson = {
  name: string;
  role: string;
  badge?: string;
  href?: string;
  photo?: {
    src: string;
    alt: string;
  };
};

export type LeadershipSectionProps = {
  id?: string;
  heading: string;
  lead?: string;
  people: LeadershipPerson[];
  viewAll?: {
    label: string;
    href: string;
  };
};

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LeadershipSection({
  id = 'leadership',
  heading,
  lead,
  people,
  viewAll,
}: LeadershipSectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="nds-patterns-section">
      <div className="nds-container">
        <div
          className="nds-meet-the-leadership nds-meet-the-leadership--preview"
          aria-labelledby={headingId}
        >
          <div className="nds-meet-the-leadership__header" data-animate="reveal">
            <div className="nds-meet-the-leadership__intro">
              <h2 className="nds-meet-the-leadership__title" id={headingId}>
                {heading}
              </h2>
              {lead ? <p className="nds-meet-the-leadership__lead">{lead}</p> : null}
            </div>
            {viewAll ? (
              <div className="nds-meet-the-leadership__toolbar">
                <Button href={withBase(viewAll.href)} variant="primary" icon={<ArrowRight />}>
                  {viewAll.label}
                </Button>
              </div>
            ) : null}
          </div>

          <ul className="nds-meet-the-leadership__grid" data-animate="stagger">
            {people.map((person) => {
              const cardContent = (
                <>
                  <span className="nds-person-card__media">
                    {person.photo ? (
                      <img
                        className="nds-person-card__photo"
                        src={withBase(person.photo.src)}
                        alt={person.photo.alt}
                        width={240}
                        height={240}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="nds-patterns-person-initials" aria-hidden="true">
                        {getInitials(person.name)}
                      </span>
                    )}
                  </span>
                  <span className="nds-person-card__body">
                    <span className="nds-person-card__header">
                      {person.badge ? (
                        <span className="nds-badge nds-badge--standard nds-badge--neutral">
                          <span className="nds-badge__label">{person.badge}</span>
                        </span>
                      ) : null}
                      <span className="nds-person-card__name">{person.name}</span>
                    </span>
                    <span className="nds-person-card__role">{person.role}</span>
                  </span>
                </>
              );

              return (
                <li key={person.role + person.name} className="nds-meet-the-leadership__item" data-animate-item="">
                  {person.href ? (
                    <a className="nds-person-card" href={withBase(person.href)}>
                      {cardContent}
                    </a>
                  ) : (
                    <div className="nds-person-card">{cardContent}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
