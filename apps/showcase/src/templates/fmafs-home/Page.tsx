import { Badge, Button, Card } from '@nigerian-design-system/react';
import { withBase, withBaseSrcSet } from '../../site/basePath';
import {
  FaqSection,
  HeroSection,
  ImpactFigures,
  InfographicFigure,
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
  fmafsFarmerSpotlight,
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
      <HeroSection
        {...fmafsHero}
        visual={
          <InfographicFigure
            priority
            image={fmafsFarmlandInfographic.image}
            callouts={fmafsFarmlandInfographic.callouts}
            source={fmafsFarmlandInfographic.source}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        }
      />

      <section id="farmland" aria-labelledby="farmland-heading" className="nds-patterns-section">
        <div className="nds-container fmafs-spotlight" data-animate="reveal">
          <div className="fmafs-spotlight__media">
            <img
              src={withBase(fmafsFarmerSpotlight.image.src)}
              srcSet={withBaseSrcSet(fmafsFarmerSpotlight.image.srcSet)}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt={fmafsFarmerSpotlight.image.alt}
              width={fmafsFarmerSpotlight.image.width}
              height={fmafsFarmerSpotlight.image.height}
              loading="lazy"
              decoding="async"
              className="fmafs-spotlight__img"
            />
          </div>
          <div className="fmafs-spotlight__copy">
            <h2 id="farmland-heading" className="nds-patterns-section-title">
              {fmafsFarmerSpotlight.heading}
            </h2>
            <p className="nds-patterns-section-intro">{fmafsFarmerSpotlight.body}</p>
            <div className="nds-patterns-hero__actions">
              <Button href={withBase(fmafsFarmerSpotlight.cta.href)} variant="primary">
                {fmafsFarmerSpotlight.cta.label}
              </Button>
              <Button href={withBase(fmafsFarmerSpotlight.secondary.href)} variant="outline">
                {fmafsFarmerSpotlight.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ImpactFigures {...fmafsImpact} />

      <TaskGrid
        id="tasks"
        heading="How can we help you?"
        intro="Direct entry points for farmers, investors, researchers, and citizens."
        tasks={fmafsTasks}
        columns={4}
      />

      <PhotoInfographic {...fmafsProduceInfographic} />

      <section
        id="programmes"
        aria-labelledby="programmes-heading"
        className="nds-patterns-section nds-patterns-section--editorial"
      >
        <div className="nds-container">
          <header className="nds-patterns-section-header" data-animate="reveal">
            <h2 id="programmes-heading" className="nds-patterns-section-title">
              Flagship programmes
            </h2>
            <p className="nds-patterns-section-intro">
              Targeted federal initiatives improving farm yields, rural infrastructure, and food supply chains.
            </p>
          </header>
          <div className="nds-patterns-card-grid" data-animate="stagger">
            {fmafsProgrammes.map((prog) => (
              <div key={prog.title} className="nds-patterns-card-slot" data-animate-item="">
                <Card
                  href={withBase(prog.href)}
                  title={prog.title}
                  body={prog.body}
                  imageSrc={prog.imageSrc ? withBase(prog.imageSrc) : undefined}
                  imageAlt={prog.imageAlt}
                  headingLevel={3}
                />
              </div>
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
          <header className="nds-patterns-section-header" data-animate="reveal">
            <h2 id="events-heading" className="nds-patterns-section-title">
              Recent and upcoming events
            </h2>
          </header>
          <ul className="fmafs-events-list" data-animate="stagger">
            {fmafsEvents.map((ev) => (
              <li key={ev.title} className="fmafs-events-item" data-animate-item="">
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
        lead="Replace placeholder names and sample portraits with verified officials before publishing live."
        people={fmafsLeadership}
      />

      <section id="agencies" aria-labelledby="agencies-heading" className="nds-patterns-section nds-patterns-section--subtle">
        <div className="nds-container">
          <header className="nds-patterns-section-header" data-animate="reveal">
            <h2 id="agencies-heading" className="nds-patterns-section-title">
              Agencies and parastatals
            </h2>
            <p className="nds-patterns-section-intro">
              Research councils, seed regulators, and finance institutions operating under FMAFS.
            </p>
          </header>
          <ul className="fmafs-agencies-grid" data-animate="stagger">
            {fmafsAgencies.map((agency) => (
              <li key={agency.name} className="fmafs-agency-item" data-animate-item="">
                <a className="nds-link nds-link--md nds-link--standalone" href={withBase(agency.href)}>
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
        supportPrompt="Need direct assistance? Contact the FMAFS farmer helpdesk or visit your state ADP office."
        items={fmafsFaqs}
      />

      <OfficeLocation {...fmafsOffice} />
    </PageShell>
  );
}
