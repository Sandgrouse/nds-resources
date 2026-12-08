import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Link as NdsLink } from '@nigerian-design-system/react';
import {
  FaqSection,
  HeroSection,
  ImpactFigures,
  LeadershipSection,
  NewsList,
  OfficeLocation,
  PhotoInfographic,
  StorySteps,
  TaskGrid,
} from '../patterns';
import { REPO_URL } from './config';

export function PatternsPage() {
  useEffect(() => {
    document.title = 'Patterns — NDS Resources';
  }, []);

  return (
    <div className="site-shell" data-accent="green">
      <header className="site-header">
        <div className="nds-container site-header__inner">
          <Link to="/" className="site-brand">
            <img src="/images/coat-of-arms.png" alt="" width={36} height={31} aria-hidden="true" />
            <span>NDS Resources</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            <Link to="/" className="nds-link nds-link--md">
              Templates
            </Link>
            <NdsLink href={`${REPO_URL}/tree/main/apps/showcase/src/patterns`} target="_blank" rel="noopener noreferrer">
              Pattern source
            </NdsLink>
          </nav>
        </div>
      </header>

      <main id="main-content" className="site-main">
        <HeroSection
          tone="split"
          eyebrow="Pattern library"
          title="Composed NDS page patterns"
          lead="Reusable sections built strictly from @nigerian-design-system/react and @nigerian-design-system/tokens. Copy any file from src/patterns into your own project."
          image={{
            src: '/templates/fmafs-home/hero-800.webp',
            alt: 'Sample Nigerian agricultural field scene',
            width: 800,
            height: 450,
          }}
          actions={[{ label: 'Browse templates', href: '/' }]}
        />

        <div className="site-pattern-demo">
          <ImpactFigures
            id="demo-impact"
            heading="ImpactFigures"
            intro="Wraps the official NDS KeyFigures component with a section heading and mandatory source attribution."
            figures={[
              { value: '41', label: 'official NDS component specs' },
              { value: '2', label: 'MDA homepage templates' },
              { value: '< 180 KB', label: 'hero WebP budget' },
            ]}
            source="Demo metrics for pattern preview."
          />
          <div className="nds-container">
            <pre className="site-code-block">
              <code>{`<ImpactFigures heading="By the numbers" figures={[{ value: '41', label: 'specs' }]} source="Source…" />`}</code>
            </pre>
          </div>
        </div>

        <div className="site-pattern-demo">
          <PhotoInfographic
            id="demo-infographic"
            eyebrow="Data visual"
            heading="PhotoInfographic"
            intro="Text-free photoreal 3D artwork paired with semantic HTML callouts that collapse into a readable grid on mobile."
            headline={{ value: '100%', label: 'HTML-authored labels and accessible figures' }}
            image={{
              src: '/templates/fmafs-home/info-produce-jars-800.webp',
              width: 800,
              height: 600,
            }}
            callouts={[
              { value: '10%', label: 'Sorghum', x: 16, y: 36, tone: 'dark' },
              { value: '14%', label: 'Rice', x: 33, y: 32, tone: 'light' },
              { value: '18%', label: 'Yam', x: 50, y: 28, tone: 'accent' },
              { value: '24%', label: 'Maize', x: 67, y: 23, tone: 'dark' },
              { value: '34%', label: 'Cassava', x: 84, y: 18, tone: 'accent' },
            ]}
            source="Sample data for pattern demonstration."
          />
          <div className="nds-container">
            <pre className="site-code-block">
              <code>{`<PhotoInfographic id="produce" heading="…" image={…} callouts={[{ value: '34%', label: 'Cassava', x: 84, y: 18 }]} source="…" />`}</code>
            </pre>
          </div>
        </div>

        <div className="site-pattern-demo">
          <TaskGrid
            id="demo-tasks"
            heading="TaskGrid"
            intro="Task-first citizen entry cards using clickable NDS Card components."
            tasks={[
              { title: 'Pay a water bill', description: 'Settle monthly utility bills online.', href: '/templates/fctwb-home/service/pay-bill' },
              { title: 'Find an agro programme', description: 'Explore support for smallholder farmers.', href: '/templates/fmafs-home/service/farmers' },
              { title: 'Validate an RRR', description: 'Confirm payment reference status.', href: '/templates/fctwb-home/service/validate-rrr' },
            ]}
          />
          <div className="nds-container">
            <pre className="site-code-block">
              <code>{`<TaskGrid heading="How can we help?" tasks={[{ title: 'Pay a bill', description: '…', href: '/service/pay-bill' }]} />`}</code>
            </pre>
          </div>
        </div>

        <div className="site-pattern-demo">
          <StorySteps
            id="demo-steps"
            heading="StorySteps"
            intro="Ordered horizontal steps on desktop that stack cleanly on mobile."
            steps={[
              { title: 'Check your meter', description: 'Read the serial number on your water meter.' },
              { title: 'Validate account', description: 'Confirm your property address and tariff band.' },
              { title: 'Pay online', description: 'Use your Remita Retrieval Reference (RRR).' },
              { title: 'Download receipt', description: 'Save your confirmation for your records.' },
            ]}
          />
        </div>

        <div className="site-pattern-demo">
          <NewsList
            id="demo-news"
            heading="NewsList"
            items={[
              {
                title: 'Nigerian Design System launches for federal agencies',
                date: '2026-12-07',
                summary: 'Official standards, tokens, and React components are now available at design.gov.ng.',
                href: 'https://www.design.gov.ng/',
                tag: 'Announcement',
              },
            ]}
          />
        </div>

        <div className="site-pattern-demo">
          <LeadershipSection
            id="demo-leadership"
            heading="LeadershipSection"
            lead="Uses the official NDS meet-the-leadership and person-card markup contracts."
            people={[
              { name: 'Ada Okafor', role: 'Director, Digital Services', badge: 'Ministry' },
              { name: 'Ibrahim Sule', role: 'Head of Engineering', badge: 'Agency' },
            ]}
          />
        </div>

        <div className="site-pattern-demo">
          <FaqSection
            id="demo-faq"
            idPrefix="patterns-faq"
            heading="FaqSection"
            intro="Interactive accordion group following the NDS FAQ pattern."
            items={[
              {
                question: 'Can I restyle NDS components?',
                answer: 'No. Keep official .nds-* styles untouched and style custom layout sections with NDS tokens.',
              },
              {
                question: 'Where do ministry texts and stats live?',
                answer: 'All content lives in each template’s content.ts file so agencies can swap copy easily.',
              },
            ]}
          />
        </div>

        <OfficeLocation
          id="demo-office"
          heading="OfficeLocation"
          directionsHref="https://www.openstreetmap.org/?mlat=9.0579&mlon=7.4951#map=13/9.0579/7.4951"
          contact={{
            email: { href: 'mailto:info@example.gov.ng', label: 'info@example.gov.ng' },
            phones: [{ href: 'tel:+2348000000000', label: '+234 800 000 0000' }],
            addresses: [{ region: 'Abuja FCT', lines: 'Federal Secretariat Complex, Abuja' }],
            openingHours: 'Monday to Friday, 8:00 am to 4:00 pm',
          }}
        />
      </main>

      <footer className="site-footer">
        <div className="nds-container site-footer__inner">
          <p>Community open-source project — not an official Government of Nigeria or NITDA website.</p>
          <Link to="/">Back to templates</Link>
        </div>
      </footer>
    </div>
  );
}
