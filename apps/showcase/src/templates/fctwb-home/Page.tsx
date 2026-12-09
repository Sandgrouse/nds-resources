import { useState } from 'react';
import {
  Calculator,
  CheckCircle,
  Compass,
  Drop,
  Eye,
  Gauge,
  PhoneCall,
  Plant,
  Receipt,
  SealCheck,
  SlidersHorizontal,
  UserCircle,
  Wrench,
} from '@phosphor-icons/react';
import { Badge, Button, Card, Link, TextInput } from '@nigerian-design-system/react';
import { withBase, withBaseSrcSet } from '../../site/basePath';
import {
  FaqSection,
  HeroSection,
  ImpactFigures,
  InfographicFigure,
  LeadershipSection,
  NewsList,
  OfficeLocation,
  OfficialAndroidIcon,
  OfficialAppleIcon,
  PageShell,
  PhotoInfographic,
  StorySteps,
  TaskGrid,
} from '../../patterns';
import {
  fctwbAbout,
  fctwbAppShowcase,
  fctwbDistrictStatus,
  fctwbFaqs,
  fctwbHero,
  fctwbImpact,
  fctwbLeadership,
  fctwbNews,
  fctwbOffice,
  fctwbQuickActions,
  fctwbShell,
  fctwbTasks,
  fctwbUtilityServices,
  fctwbWaterInfographic,
  fctwbWaterJourneyInfographic,
  fctwbWaterSavingSteps,
} from './content';
import { FctwbWorkbench, type WorkbenchTabId } from './FctwbWorkbench';
import './styles.css';

const TASK_ICONS = [
  <UserCircle key="account" size={24} weight="fill" aria-hidden="true" />,
  <Receipt key="bill" size={24} weight="fill" aria-hidden="true" />,
  <SealCheck key="rrr" size={24} weight="fill" aria-hidden="true" />,
  <Calculator key="calc" size={24} weight="fill" aria-hidden="true" />,
  <Gauge key="meter" size={24} weight="fill" aria-hidden="true" />,
  <Wrench key="leak" size={24} weight="fill" aria-hidden="true" />,
];

const STEP_ICONS = [
  <Drop key="tap" size={22} weight="fill" aria-hidden="true" />,
  <SlidersHorizontal key="cistern" size={22} weight="fill" aria-hidden="true" />,
  <Plant key="garden" size={22} weight="fill" aria-hidden="true" />,
  <PhoneCall key="call" size={22} weight="fill" aria-hidden="true" />,
];

export default function FctwbHomePage() {
  const [workbenchTab, setWorkbenchTab] = useState<WorkbenchTabId>('calculator');

  const tasksWithIcons = fctwbTasks.map((task, idx) => ({
    ...task,
    icon: TASK_ICONS[idx],
  }));

  const stepsWithIcons = fctwbWaterSavingSteps.map((step, idx) => ({
    ...step,
    icon: STEP_ICONS[idx],
  }));

  return (
    <PageShell {...fctwbShell}>
      <HeroSection
        {...fctwbHero}
        visual={
          <InfographicFigure
            priority
            image={fctwbWaterInfographic.image}
            callouts={fctwbWaterInfographic.callouts}
            source={fctwbWaterInfographic.source}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        }
      >
        <div className="fctwb-hero-bar">
          <form
            className="fctwb-hero-bar__search"
            role="search"
            aria-label="Search FCT Water Board services"
            action={withBase('/templates/fctwb-home/service/online-account')}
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
              <Button key={act.href} href={withBase(act.href)} variant={act.variant} size="sm">
                {act.label}
              </Button>
            ))}
            <Button
              href="#self-service"
              variant="outline"
              size="sm"
              onClick={() => setWorkbenchTab('calculator')}
            >
              Consumption calculator
            </Button>
          </div>
        </div>
      </HeroSection>

      <TaskGrid
        id="tasks"
        heading="How can we help you today?"
        intro="Direct self-service tools for Abuja residents, businesses, and property developers."
        tasks={tasksWithIcons}
        columns={3}
      />

      <FctwbWorkbench activeTab={workbenchTab} onSelectTab={setWorkbenchTab} />

      <PhotoInfographic {...fctwbWaterJourneyInfographic} />

      <section
        id="services"
        aria-labelledby="services-heading"
        className="nds-patterns-section nds-patterns-section--editorial"
      >
        <div className="nds-container">
          <header className="nds-patterns-section-header" data-animate="reveal">
            <h2 id="services-heading" className="nds-patterns-section-title">
              Water and utility services
            </h2>
            <p className="nds-patterns-section-intro">
              Safe potable water supply, bulk tanker delivery, metering, and groundwater regulation across the FCT.
            </p>
          </header>
          <div className="nds-patterns-card-grid" data-animate="stagger">
            {fctwbUtilityServices.map((svc) => (
              <div key={svc.title} className="nds-patterns-card-slot" data-animate-item="">
                <Card
                  href={withBase(svc.href)}
                  title={svc.title}
                  body={svc.body}
                  imageSrc={withBase(svc.imageSrc)}
                  imageAlt={svc.imageAlt}
                  headingLevel={3}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="supply-status" aria-labelledby="supply-status-heading" className="nds-patterns-section">
        <div className="nds-container">
          <div className="nds-patterns-section-row" data-animate="reveal">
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

          <div className="fctwb-status-table-wrap" data-animate="reveal">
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
                    <td className="fctwb-status-table__time">{row.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ImpactFigures {...fctwbImpact} />

      <section
        id="mobile-app"
        aria-labelledby="app-promo-heading"
        className="nds-patterns-section fctwb-app-band"
      >
        <div className="nds-container fctwb-app-showcase" data-animate="reveal">
          <div className="fctwb-app-showcase__copy">
            <div>
              <Badge label={fctwbAppShowcase.badge} variant="info" />
            </div>
            <h2 id="app-promo-heading" className="nds-patterns-section-title">
              {fctwbAppShowcase.heading}
            </h2>
            <p className="nds-patterns-section-intro">{fctwbAppShowcase.lead}</p>
            <ul className="fctwb-app-highlights">
              {fctwbAppShowcase.highlights.map((point) => (
                <li key={point} className="fctwb-app-highlights__item">
                  <CheckCircle size={20} weight="fill" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="nds-patterns-hero__actions">
              <Button href={withBase('/templates/fctwb-home/service/online-account')} variant="primary">
                <span className="fctwb-app-btn-label">
                  <OfficialAndroidIcon />
                  <span>Android (Google Play)</span>
                </span>
              </Button>
              <Button href={withBase('/templates/fctwb-home/service/online-account')} variant="outline">
                <span className="fctwb-app-btn-label">
                  <OfficialAppleIcon />
                  <span>iOS (App Store)</span>
                </span>
              </Button>
            </div>
          </div>

          <div className="fctwb-app-showcase__media">
            <img
              src={withBase(fctwbAppShowcase.image.src)}
              srcSet={withBaseSrcSet(fctwbAppShowcase.image.srcSet)}
              sizes="(min-width: 768px) 48vw, 100vw"
              alt={fctwbAppShowcase.image.alt}
              width={fctwbAppShowcase.image.width}
              height={fctwbAppShowcase.image.height}
              loading="lazy"
              decoding="async"
              className="fctwb-app-showcase__img"
            />
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="nds-patterns-section nds-patterns-section--subtle">
        <div className="nds-container">
          <header className="nds-patterns-section-header" data-animate="reveal">
            <h2 id="about-heading" className="nds-patterns-section-title">
              {fctwbAbout.heading}
            </h2>
            <p className="nds-patterns-section-intro">{fctwbAbout.overview}</p>
          </header>

          <div className="fctwb-about-grid" data-animate="stagger">
            <article className="fctwb-statement-card" data-animate-item="">
              <div className="fctwb-statement-card__head">
                <Eye size={24} weight="fill" className="fctwb-statement-card__icon" aria-hidden="true" />
                <h3 className="fctwb-statement-card__title">Vision statement</h3>
              </div>
              <p className="fctwb-statement-card__body">{fctwbAbout.vision}</p>
            </article>

            <article className="fctwb-statement-card" data-animate-item="">
              <div className="fctwb-statement-card__head">
                <Compass size={24} weight="fill" className="fctwb-statement-card__icon" aria-hidden="true" />
                <h3 className="fctwb-statement-card__title">Mission statement</h3>
              </div>
              <p className="fctwb-statement-card__body">{fctwbAbout.mission}</p>
            </article>
          </div>
        </div>
      </section>

      <LeadershipSection
        id="leadership"
        heading="Board leadership & operations"
        lead="Led by the Acting General Manager; replace directorate placeholders with verified officials before publishing."
        people={fctwbLeadership}
      />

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
        steps={stepsWithIcons}
      />

      <FaqSection
        id="faq"
        idPrefix="fctwb-faq"
        heading="Frequently asked questions"
        intro="Quick answers on paying bills, validating RRR codes, meter requests, and leak reporting."
        supportPrompt="24/7 emergency desk: +234 805 971 0600 or customercare@fctwb.gov.ng."
        items={fctwbFaqs}
      />

      <OfficeLocation {...fctwbOffice} />
    </PageShell>
  );
}
