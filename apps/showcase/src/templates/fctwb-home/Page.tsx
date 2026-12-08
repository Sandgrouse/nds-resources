import { Badge, Button, Card, Link, TextInput } from '@nigerian-design-system/react';
import {
  FaqSection,
  HeroSection,
  ImpactFigures,
  NewsList,
  OfficeLocation,
  PageShell,
  StorySteps,
  TaskGrid,
} from '../../patterns';
import {
  fctwbAbout,
  fctwbDistrictStatus,
  fctwbFaqs,
  fctwbHero,
  fctwbImpact,
  fctwbNews,
  fctwbOffice,
  fctwbQuickActions,
  fctwbShell,
  fctwbTasks,
  fctwbUtilityServices,
  fctwbWaterSavingSteps,
} from './content';
import './styles.css';

export default function FctwbHomePage() {
  return (
    <PageShell {...fctwbShell}>
      <HeroSection {...fctwbHero}>
        <div className="fctwb-hero-bar">
          <form
            className="fctwb-hero-bar__search"
            role="search"
            aria-label="Search FCT Water Board services"
            action="/templates/fctwb-home/service/online-account"
            method="get"
          >
            <TextInput
              id="fctwb-hero-search"
              name="q"
              type="search"
              label="What do you need help with?"
              placeholder="Search bills, RRR, meters, leaks…"
            />
            <Button type="submit" variant="primary" size="md">
              Find service
            </Button>
          </form>
          <div className="fctwb-hero-bar__links">
            {fctwbQuickActions.map((act) => (
              <Button key={act.href} href={act.href} variant={act.variant} size="sm">
                {act.label}
              </Button>
            ))}
          </div>
        </div>
      </HeroSection>

      <TaskGrid
        id="tasks"
        heading="How can we help you today?"
        intro="Direct self-service tools for Abuja residents, businesses, and property developers."
        tasks={fctwbTasks}
      />

      <section
        id="services"
        aria-labelledby="services-heading"
        className="nds-patterns-section nds-patterns-section--subtle"
      >
        <div className="nds-container">
          <header className="nds-patterns-section-header">
            <h2 id="services-heading" className="nds-patterns-section-title">
              Water and utility services
            </h2>
            <p className="nds-patterns-section-intro">
              Safe potable water supply, bulk tanker delivery, metering, and groundwater regulation across the FCT.
            </p>
          </header>
          <div className="nds-patterns-card-grid">
            {fctwbUtilityServices.map((svc) => (
              <Card
                key={svc.title}
                href={svc.href}
                title={svc.title}
                body={svc.body}
                imageSrc={svc.imageSrc}
                imageAlt={svc.imageAlt}
                headingLevel={3}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="supply-status" aria-labelledby="supply-status-heading" className="nds-patterns-section">
        <div className="nds-container">
          <div className="nds-patterns-section-row">
            <header className="nds-patterns-section-header">
              <h2 id="supply-status-heading" className="nds-patterns-section-title">
                Water supply in your area
              </h2>
              <p className="nds-patterns-section-intro">
                Sample status for demonstration — check district supply pressure and scheduled maintenance.
              </p>
            </header>
            <Link
              href="https://www.openstreetmap.org/?mlat=9.0579&mlon=7.4951#map=12/9.0579/7.4951"
              standalone
              size="md"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Abuja service area on map
            </Link>
          </div>

          <div className="fctwb-status-table-wrap">
            <table className="fctwb-status-table">
              <caption className="nds-sr-only">FCT district water supply status (sample data)</caption>
              <thead>
                <tr>
                  <th scope="col">District</th>
                  <th scope="col">Zone</th>
                  <th scope="col">Supply status</th>
                  <th scope="col">Last updated</th>
                </tr>
              </thead>
              <tbody>
                {fctwbDistrictStatus.map((row) => (
                  <tr key={row.district}>
                    <td>
                      <strong>{row.district}</strong>
                    </td>
                    <td>{row.zone}</td>
                    <td>
                      <Badge label={row.status} variant={row.variant} />
                    </td>
                    <td>{row.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ImpactFigures {...fctwbImpact} />

      <NewsList
        id="news"
        heading="News, notices, and water advisories"
        intro="Planned maintenance schedules, billing guides, and water quality updates."
        items={fctwbNews}
      />

      <StorySteps
        id="save-water"
        heading="Save water at home"
        intro="Simple daily habits that keep household water bills lower and protect FCT reservoirs."
        steps={fctwbWaterSavingSteps}
      />

      <section id="about" aria-labelledby="app-promo-heading" className="nds-patterns-section">
        <div className="nds-container fctwb-two-col">
          <div className="fctwb-promo-card">
            <p className="nds-patterns-eyebrow">FCT Waterboard Mobile App</p>
            <h2 id="app-promo-heading" className="nds-patterns-section-title">
              Manage your water account on the go
            </h2>
            <p className="nds-patterns-section-intro">
              View monthly bills, validate RRR receipts, and log burst-pipe locations directly from your phone.
            </p>
            <div className="nds-patterns-hero__actions">
              <Button href="/templates/fctwb-home/service/online-account" variant="primary">
                Android (Google Play)
              </Button>
              <Button href="/templates/fctwb-home/service/online-account" variant="outline">
                iOS (App Store)
              </Button>
            </div>
          </div>

          <div className="fctwb-about-card">
            <h2 className="fctwb-about-card__title">About the FCT Water Board</h2>
            <p>
              <strong>Acting General Manager:</strong> {fctwbAbout.actingGm}
            </p>
            <p>
              <strong>Vision:</strong> {fctwbAbout.vision}
            </p>
            <p>
              <strong>Mission:</strong> {fctwbAbout.mission}
            </p>
          </div>
        </div>
      </section>

      <FaqSection
        id="faq"
        idPrefix="fctwb-faq"
        heading="Frequently asked questions"
        intro="Quick answers on paying bills, validating RRR codes, meter requests, and leak reporting."
        items={fctwbFaqs}
      />

      <OfficeLocation {...fctwbOffice} />
    </PageShell>
  );
}
