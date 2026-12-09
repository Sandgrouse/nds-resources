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
  UsersThree,
  Warehouse,
  Wrench,
} from '@phosphor-icons/react';
import { Badge, Breadcrumb, Button, Card } from '@nigerian-design-system/react';
import resourcesData from '../../../../resources/resources.json';
import { OfficialAndroidIcon, OfficialAppleIcon } from '../patterns';
import { withBase } from './basePath';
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

const FILTER_TYPES = ['all', 'official', 'figma', 'template', 'skill'] as const;

function renderResourceCard(item: ResourceEntry, headingLevel: 2 | 3) {
  const isOfficial = item.type === 'official';
  return (
    <div key={item.name} className="site-card-slot" data-animate-item="">
      <Card
        href={item.url}
        title={item.name}
        caption={
          <span className="site-resource-meta">
            {isOfficial ? (
              <span className="site-badge-official">
                <img
                  src={withBase('/images/coat-of-arms.png')}
                  alt=""
                  width={16}
                  height={14}
                  aria-hidden="true"
                  className="site-badge-official__crest"
                />
                <span>Official NDS</span>
              </span>
            ) : (
              <span className="site-badge-community">Community · {item.type.toUpperCase()}</span>
            )}
            <span>
              {item.author} · {item.license}
            </span>
          </span>
        }
        body={item.description}
        headingLevel={headingLevel}
      />
    </div>
  );
}

export function ResourcesPage() {
  const [filter, setFilter] = useState<(typeof FILTER_TYPES)[number]>('all');
  const resources = resourcesData as ResourceEntry[];
  const filtered = filter === 'all' ? resources : resources.filter((item) => item.type === filter);
  const officialItems = filtered.filter((item) => item.type === 'official');
  const communityItems = filtered.filter((item) => item.type !== 'official');

  useEffect(() => {
    document.title = 'Community Resources & Missing Icons — NDS Resources';
  }, []);

  return (
    <SiteLayout accent="green">
      <section className="site-section" aria-labelledby="resources-page-heading">
        <div className="nds-container site-detail-stack">
          <Breadcrumb items={[{ label: 'Home', href: withBase('/') }]} current="Resources & icons" />

          <div className="site-detail-header" data-animate="reveal">
            <Badge label={`${resources.length} indexed resources`} variant="info" />
            <h1 id="resources-page-heading" className="site-hero__title">
              Community resource directory &amp; missing MDA icons
            </h1>
            <p className="site-hero__lead">
              Official Nigerian Design System packages alongside community templates, AI coding skills, and a
              proposed Phosphor Fill icon expansion for ministry and agency portals.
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

          {officialItems.length > 0 ? (
            <section className="site-resource-group" aria-labelledby="official-resources-heading">
              <header className="site-resource-group__header" data-animate="reveal">
                <img
                  src={withBase('/images/coat-of-arms.png')}
                  alt=""
                  width={36}
                  height={31}
                  aria-hidden="true"
                  className="site-official-crest"
                />
                <div className="site-resource-group__title-wrap">
                  <div className="site-resource-group__title-row">
                    <h2 id="official-resources-heading" className="site-resource-group__title">
                      Official Nigerian Design System
                    </h2>
                    <Badge label={`${officialItems.length} official`} variant="success" />
                  </div>
                  <p className="site-section__intro">
                    Official packages, component specs, tokens, and documentation maintained by NITDA and the
                    core <code>nds-ng</code> team at design.gov.ng.
                  </p>
                </div>
              </header>
              <div className="site-grid--3" data-animate="stagger">
                {officialItems.map((item) => renderResourceCard(item, 3))}
              </div>
            </section>
          ) : null}

          {communityItems.length > 0 ? (
            <section className="site-resource-group" aria-labelledby="community-resources-heading">
              <header className="site-resource-group__header" data-animate="reveal">
                <span className="nds-patterns-task-icon" aria-hidden="true">
                  <UsersThree size={24} weight="fill" aria-hidden="true" />
                </span>
                <div className="site-resource-group__title-wrap">
                  <div className="site-resource-group__title-row">
                    <h2 id="community-resources-heading" className="site-resource-group__title">
                      Community templates, skills &amp; tools
                    </h2>
                    <Badge label={`${communityItems.length} community`} variant="info" />
                  </div>
                  <p className="site-section__intro">
                    Open-source MDA homepage templates, AI coding skills, and tooling maintained by community
                    contributors — not affiliated with NITDA or FGN.
                  </p>
                </div>
              </header>
              <div className="site-grid--3" data-animate="stagger">
                {communityItems.map((item) => renderResourceCard(item, 3))}
              </div>
            </section>
          ) : null}
        </div>
      </section>

      <section
        id="missing-icons"
        aria-labelledby="missing-icons-heading"
        className="site-section site-section--subtle"
      >
        <div className="nds-container site-detail-stack">
          <header className="site-section__header" data-animate="reveal">
            <h2 id="missing-icons-heading" className="site-section__title">
              Proposed missing MDA icons (Phosphor Fill)
            </h2>
            <p className="site-section__intro">
              NDS officially standardises on Phosphor Icons 2.1.1 in <strong>Fill weight</strong> (26 base UI icons + 5
              social marks). Below are {MISSING_ICONS.length} domain icons needed across billing, utilities,
              agriculture, and mobile apps—rendered live via <code>@phosphor-icons/react</code>.
            </p>
          </header>

          <ul className="site-icons-grid" data-animate="stagger">
            {MISSING_ICONS.map((entry) => (
              <li key={entry.id} className="site-icon-card" data-animate-item="">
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
