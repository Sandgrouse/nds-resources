import type { ReactNode } from 'react';
import { Card } from '@nigerian-design-system/react';
import { withBase } from '../site/basePath';

export type TaskItem = {
  title: string;
  description: string;
  href: string;
  icon?: ReactNode;
  image?: {
    src: string;
    alt: string;
  };
};

export type TaskGridProps = {
  id?: string;
  heading: string;
  intro?: string;
  tasks: TaskItem[];
  headingLevel?: 2 | 3;
  columns?: 2 | 3 | 4;
};

export function TaskGrid({
  id = 'tasks',
  heading,
  intro,
  tasks,
  headingLevel = 2,
  columns,
}: TaskGridProps) {
  const headingId = `${id}-heading`;
  const HeadingTag = headingLevel === 2 ? 'h2' : 'h3';
  const cardHeadingLevel = (headingLevel + 1) as 3 | 4;
  const resolvedColumns = columns ?? (tasks.length === 4 ? 4 : 3);

  return (
    <section id={id} aria-labelledby={headingId} className="nds-patterns-section nds-patterns-tasks">
      <div className="nds-container">
        <header className="nds-patterns-section-header" data-animate="reveal">
          <HeadingTag id={headingId} className="nds-patterns-section-title">
            {heading}
          </HeadingTag>
          {intro ? <p className="nds-patterns-section-intro">{intro}</p> : null}
        </header>
        <div className={`nds-patterns-card-grid nds-patterns-card-grid--${resolvedColumns}`} data-animate="stagger">
          {tasks.map((task) => (
            <div key={task.href + task.title} className="nds-patterns-card-slot" data-animate-item="">
              <Card
                href={withBase(task.href)}
                title={task.title}
                body={task.description}
                imageSrc={task.image ? withBase(task.image.src) : undefined}
                imageAlt={task.image?.alt}
                caption={
                  !task.image && task.icon ? (
                    <span className="nds-patterns-task-icon" aria-hidden="true">
                      {task.icon}
                    </span>
                  ) : undefined
                }
                headingLevel={cardHeadingLevel}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
