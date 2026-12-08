import { Badge, Card } from '@nigerian-design-system/react';
import {
  FaqSection,
  HeroSection,
  ImpactFigures,
  LeadershipSection,
  NewsList,
  OfficeLocation,
  PageShell,
  PhotoInfographic,
  TaskGrid,
} from '../../patterns';
import {
  fmafsAgencies,
  fmafsEvents,
  fmafsFaqs,
  fmafsFarmlandInfographic,
  fmafsHero,
  fmafsImpact,
  fmafsLeadership,
  fmafsNews,
  fmafsOffice,
  fmafsProduceInfographic,
  fmafsProgrammes,
  fmafsSeedToMarketInfographic,
  fmafsShell,
  fmafsTasks,
} from './content';
import './styles.css';

export default function FmafsHomePage() {
  return (
    <PageShell {...fmafsShell}>
      <HeroSection {...fmafsHero} />

      <PhotoInfographic {...fmafsFarmlandInfographic} />

      <ImpactFigures {...fmafsImpact} />

      <TaskGrid
        id="tasks"
        heading="How can we help you?"
        intro="Direct entry points for farmers, investors, researchers, and citizens."
        tasks={fmafsTasks}
      />

      <PhotoInfographic {...fmafsProduceInfographic} />

      <section id="programmes" aria-labelledby="programmes-heading" className="nds-patterns-section nds-patterns-section--subtle">
        <div className="nds-container">
          <header className="nds-patterns-section-header">
            <h2 id="programmes-heading" className="nds-patterns-section-title">
              Flagship programmes
            </h2>
            <p className="nds-patterns-section-intro">
              Targeted federal initiatives improving farm yields, rural infrastructure, and food supply chains.
            </p>
          </header>
          <div className="nds-patterns-card-grid">
            {fmafsProgrammes.map((prog) => (
              <Card
                key={prog.title}
                href={prog.href}
                title={prog.title}
                body={prog.body}
                imageSrc={prog.imageSrc}
                imageAlt={prog.imageAlt}
                headingLevel={3}
              />
            ))}
          </div>
        </div>
      </section>

      <PhotoInfographic {...fmafsSeedToMarketInfographic} />

      <NewsList
        id="news"
        heading="Latest news and press releases"
        intro="Official updates from the Federal Ministry of Agriculture and Food Security."
        items={fmafsNews}
        viewAll={{ label: 'All publications & reports', href: '/templates/fmafs-home/service/researchers' }}
      />

      <section aria-labelledby="events-heading" className="nds-patterns-section nds-patterns-section--subtle">
        <div className="nds-container">
          <header className="nds-patterns-section-header">
            <h2 id="events-heading" className="nds-patterns-section-title">
              Recent and upcoming events
            </h2>
          </header>
          <ul className="fmafs-events-list">
            {fmafsEvents.map((ev) => (
              <li key={ev.title} className="fmafs-events-item">
                <div>
                  <h3 className="fmafs-events-title">{ev.title}</h3>
                  <p className="fmafs-events-meta">
                    {ev.date} · {ev.location}
                  </p>
                </div>
                <Badge label="National Council" variant="info" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LeadershipSection
        id="leadership"
        heading="Ministry leadership"
        lead="Replace placeholder names with verified officials before publishing live."
        people={fmafsLeadership}
      />

      <section id="agencies" aria-labelledby="agencies-heading" className="nds-patterns-section nds-patterns-section--subtle">
        <div className="nds-container">
          <header className="nds-patterns-section-header">
            <h2 id="agencies-heading" className="nds-patterns-section-title">
              Agencies and parastatals
            </h2>
            <p className="nds-patterns-section-intro">
              Research councils, seed regulators, and finance institutions operating under FMAFS.
            </p>
          </header>
          <ul className="fmafs-agencies-grid">
            {fmafsAgencies.map((agency) => (
              <li key={agency.name} className="fmafs-agency-item">
                <a className="nds-link nds-link--md nds-link--standalone" href={agency.href}>
                  {agency.name}
                </a>
                <p className="fmafs-agency-role">{agency.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        id="faq"
        idPrefix="fmafs-faq"
        heading="Frequently asked questions"
        intro="Answers on farmer registration, seed quality enforcement, and export clearance."
        items={fmafsFaqs}
      />

      <OfficeLocation {...fmafsOffice} />
    </PageShell>
  );
}
