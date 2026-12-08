import { useEffect, useState, type ReactNode } from 'react';
import {
  Buildings,
  Calculator,
  ClipboardText,
  CreditCard,
  Drop,
  Flask,
  Gauge,
  GitBranch,
  Grains,
  IdentificationCard,
  Megaphone,
  PhoneCall,
  Plant,
  Receipt,
  SealCheck,
  ShieldWarning,
  SlidersHorizontal,
  Tractor,
  Truck,
  UserCircle,
  Warehouse,
  Wrench,
} from '@phosphor-icons/react';
import { Badge, Breadcrumb, Button, Card } from '@nigerian-design-system/react';
import resourcesData from '../../../../resources/resources.json';
import { OfficialAndroidIcon, OfficialAppleIcon } from '../patterns';
import { REPO_URL } from './config';
import { SiteLayout } from './SiteLayout';

type ResourceEntry = {
  name: string;
  type: string;
  url: string;
  author: string;
  license: string;
  description: string;
};

type MissingIconSpec = {
  id: string;
  phosphorName: string;
  useCase: string;
  category: string;
  icon: ReactNode;
};

const MISSING_ICONS: MissingIconSpec[] = [
  { id: 'nds-icon-user-circle', phosphorName: 'UserCircle', category: 'Accounts', useCase: 'Online account, citizen profile', icon: <UserCircle size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-receipt', phosphorName: 'Receipt', category: 'Billing', useCase: 'Pay water/utility bill, payment history', icon: <Receipt size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-seal-check', phosphorName: 'SealCheck', category: 'Verification', useCase: 'Validate RRR, verify certificate or licence', icon: <SealCheck size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-calculator', phosphorName: 'Calculator', category: 'Billing', useCase: 'Tariff & water consumption calculator', icon: <Calculator size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-credit-card', phosphorName: 'CreditCard', category: 'Billing', useCase: 'Card and Remita checkout options', icon: <CreditCard size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-gauge', phosphorName: 'Gauge', category: 'Utilities', useCase: 'Apply for meter, pressure readings', icon: <Gauge size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-wrench', phosphorName: 'Wrench', category: 'Utilities', useCase: 'Report a leakage, maintenance dispatch', icon: <Wrench size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-drop', phosphorName: 'Drop', category: 'Utilities', useCase: 'Potable water supply, water conservation', icon: <Drop size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-sliders-horizontal', phosphorName: 'SlidersHorizontal', category: 'Utilities', useCase: 'Valve and cistern maintenance', icon: <SlidersHorizontal size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-truck', phosphorName: 'Truck', category: 'Logistics', useCase: 'Water tanker service, commodity transport', icon: <Truck size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-flask', phosphorName: 'Flask', category: 'Quality', useCase: 'Water quality analysis, lab testing', icon: <Flask size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-pipe-network', phosphorName: 'GitBranch', category: 'Utilities', useCase: 'New pipe connection, district network', icon: <GitBranch size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-plant', phosphorName: 'Plant', category: 'Agriculture', useCase: 'Crop advisory, conservation tips', icon: <Plant size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-tractor', phosphorName: 'Tractor', category: 'Agriculture', useCase: 'Mechanisation & tractor hiring centres', icon: <Tractor size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-grains', phosphorName: 'Grains', category: 'Agriculture', useCase: 'Grain reserves, crop output', icon: <Grains size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-warehouse', phosphorName: 'Warehouse', category: 'Agriculture', useCase: 'Storage silos, agro-processing hubs', icon: <Warehouse size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-shield-warning', phosphorName: 'ShieldWarning', category: 'Safety', useCase: 'Report fake seeds or agro-chemicals', icon: <ShieldWarning size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-identification-card', phosphorName: 'IdentificationCard', category: 'Identity', useCase: 'NIN verification, farmer registration', icon: <IdentificationCard size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-clipboard-text', phosphorName: 'ClipboardText', category: 'Services', useCase: 'Permit applications, inspection checklists', icon: <ClipboardText size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-phone-call', phosphorName: 'PhoneCall', category: 'Emergency', useCase: '24/7 emergency hotline callout', icon: <PhoneCall size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-megaphone', phosphorName: 'Megaphone', category: 'Comms', useCase: 'Public advisories, press briefings', icon: <Megaphone size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-buildings', phosphorName: 'Buildings', category: 'Directory', useCase: 'State offices, agency parastatals', icon: <Buildings size={24} weight="fill" aria-hidden="true" /> },
  { id: 'nds-icon-android-logo', phosphorName: 'Android brand mark', category: 'Mobile', useCase: 'Google Play app store button', icon: <OfficialAndroidIcon /> },
  { id: 'nds-icon-apple-logo', phosphorName: 'Apple brand mark', category: 'Mobile', useCase: 'App Store download button', icon: <OfficialAppleIcon /> },
];

const FILTER_TYPES = ['all', 'official', 'template', 'skill'] as const;

export function ResourcesPage() {
  const [filter, setFilter] = useState<(typeof FILTER_TYPES)[number]>('all');
  const resources = resourcesData as ResourceEntry[];
  const filtered = filter === 'all' ? resources : resources.filter((item) => item.type === filter);

  useEffect(() => {
    document.title = 'Community Resources & Missing Icons — NDS Resources';
  }, []);

  return (
    <SiteLayout accent="green">
      <section className="site-section" aria-labelledby="resources-page-heading">
        <div className="nds-container site-detail-stack">
          <Breadcrumb items={[{ label: 'Home', href: '/' }]} current="Resources & icons" />

          <div className="site-detail-header">
            <Badge label={`${resources.length} indexed resources`} variant="info" />
            <h1 id="resources-page-heading" className="site-hero__title">
              Community resource directory &amp; missing MDA icons
            </h1>
            <p className="site-hero__lead">
              Official Nigerian Design System packages, templates, skills, and a proposed Phosphor Fill icon expansion
              for ministry and agency portals.
            </p>
            <div className="site-detail-actions">
              <Button
                href={`${REPO_URL}/issues/new?template=resource-submission.yml`}
                variant="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Submit a resource on GitHub
              </Button>
              <Button
                href={`${REPO_URL}/blob/main/resources/missing-icons.md`}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View missing-icons.md
              </Button>
            </div>
          </div>

          <div className="site-filter-bar" role="group" aria-label="Filter resources by type">
            {FILTER_TYPES.map((type) => (
              <Button
                key={type}
                type="button"
                size="sm"
                variant={filter === type ? 'primary' : 'outline'}
                onClick={() => setFilter(type)}
              >
                {type === 'all' ? `All (${resources.length})` : type}
              </Button>
            ))}
          </div>

          <div className="site-grid--3">
            {filtered.map((item) => (
              <Card
                key={item.name}
                href={item.url}
                title={item.name}
                caption={`${item.type.toUpperCase()} · ${item.author} · ${item.license}`}
                body={item.description}
                headingLevel={2}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="missing-icons"
        aria-labelledby="missing-icons-heading"
        className="site-section site-section--subtle"
      >
        <div className="nds-container site-detail-stack">
          <header className="site-section__header">
            <h2 id="missing-icons-heading" className="site-section__title">
              Proposed missing MDA icons (Phosphor Fill)
            </h2>
            <p className="site-section__intro">
              NDS officially standardises on Phosphor Icons 2.1.1 in <strong>Fill weight</strong> (26 base UI icons + 5
              social marks). Below are {MISSING_ICONS.length} domain icons needed across billing, utilities,
              agriculture, and mobile apps—rendered live via <code>@phosphor-icons/react</code>.
            </p>
          </header>

          <ul className="site-icons-grid">
            {MISSING_ICONS.map((entry) => (
              <li key={entry.id} className="site-icon-card">
                <span className="site-icon-card__glyph">{entry.icon}</span>
                <div className="site-icon-card__copy">
                  <strong className="site-icon-card__name">{entry.phosphorName}</strong>
                  <code className="site-icon-card__id">{entry.id}</code>
                  <span className="site-icon-card__use">{entry.useCase}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
