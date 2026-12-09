import { useEffect } from 'react';
import { Card } from '@nigerian-design-system/react';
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
import { withBase } from './basePath';
import { SiteLayout } from './SiteLayout';

export function PatternsPage() {
  useEffect(() => {
    document.title = 'Patterns — NDS Resources';
  }, []);

  return (
    <SiteLayout accent="green">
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
          intro="Wraps NDS KeyFigures or renders balanced 2-column cards paired with 3D mini-infographic renders."
          figures={[
            {
              value: '38',
              label: 'official NDS component specs',
              image: { src: '/templates/fmafs-home/impact-farmers-400.webp', width: 400, height: 300 },
            },
            {
              value: '2',
              label: 'MDA homepage templates',
              image: { src: '/templates/fmafs-home/impact-seeds-400.webp', width: 400, height: 300 },
            },
          ]}
          source="Demo metrics for pattern preview."
        />
        <div className="nds-container">
          <pre className="site-code-block">
            <code>{`<ImpactFigures heading="By the numbers" figures={[{ value: '38', label: 'specs', image: { src: '/templates/fmafs-home/impact-farmers-400.webp', width: 400, height: 300 } }]} source="Source…" />`}</code>
          </pre>
        </div>
      </div>

      <div className="site-pattern-demo">
        <PhotoInfographic
          id="demo-infographic"
          heading="PhotoInfographic"
          intro="Text-free photoreal 3D artwork paired with semantic HTML callouts that collapse into a readable grid on mobile."
          headline={{ value: '100%', label: 'HTML-authored labels and accessible figures' }}
          image={{
            src: '/templates/fmafs-home/info-produce-jars-800.webp',
            width: 800,
            height: 600,
          }}
          callouts={[
            { value: '10%', label: 'Sorghum', x: 14, y: 40, tone: 'dark' },
            { value: '14%', label: 'Rice', x: 32, y: 34, tone: 'light' },
            { value: '18%', label: 'Yam', x: 50, y: 28, tone: 'accent' },
            { value: '24%', label: 'Maize', x: 68, y: 22, tone: 'dark' },
            { value: '34%', label: 'Cassava', x: 86, y: 16, tone: 'accent' },
          ]}
          source="Sample data for pattern demonstration."
        />
        <div className="nds-container">
          <pre className="site-code-block">
            <code>{`<PhotoInfographic id="produce" heading="…" image={…} callouts={[{ value: '34%', label: 'Cassava', x: 86, y: 16 }]} source="…" />`}</code>
          </pre>
        </div>
      </div>

      <div className="site-pattern-demo">
        <TaskGrid
          id="demo-tasks"
          heading="TaskGrid"
          intro="Task-first citizen entry cards using clickable NDS Card components with optional icons or photography."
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
          intro="Balanced two-column split layout using the official NDS Accordion component."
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

      <div className="nds-container site-section">
        <Card
          href={withBase('/skills/nds-builder')}
          title="Use these patterns with an AI coding agent"
          body="Read the nds-builder skill page to teach Claude Code, Cursor, Codex, or Antigravity these exact patterns."
          headingLevel={2}
        />
      </div>
    </SiteLayout>
  );
}
