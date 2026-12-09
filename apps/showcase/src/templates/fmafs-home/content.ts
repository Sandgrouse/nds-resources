import type {
  FaqItem,
  HeroSectionProps,
  ImpactFiguresProps,
  LeadershipPerson,
  NewsItem,
  OfficeLocationProps,
  PhotoInfographicProps,
  TaskItem,
} from '../../patterns';
import type { TemplateServiceStub, TemplateShellConfig } from '../types';

export const fmafsShell: TemplateShellConfig = {
  accent: 'green',
  showCookieBanner: true,
  privacyHref: '/templates/fmafs-home/service/citizens',
  organisation: {
    type: 'ministry',
    name: 'Federal Ministry of Agriculture and Food Security',
    href: '/templates/fmafs-home',
    homeLabel: 'FMAFS home',
  },
  navigationItems: [
    {
      label: 'About',
      subMenu: {
        type: 'rich',
        heading: 'About the ministry',
        links: [
          {
            label: 'About FMAFS',
            href: '#farmland',
            description: 'Mandate, history since 1966, and food sovereignty vision.',
          },
          {
            label: 'Our leadership',
            href: '#leadership',
            description: 'Ministers and permanent secretary.',
          },
          {
            label: 'Agencies & parastatals',
            href: '#agencies',
            description: 'Research institutes and regulatory bodies.',
          },
        ],
      },
    },
    { label: 'Programmes', href: '#programmes' },
    { label: 'Agencies', href: '#agencies' },
    { label: 'News & events', href: '#news' },
    {
      label: 'Publications',
      subMenu: {
        type: 'list',
        links: [
          { label: 'Research and reports', href: '/templates/fmafs-home/service/researchers' },
          { label: 'Press releases', href: '#news' },
        ],
      },
    },
  ],
  footerLayout: 'columns',
  footer: {
    organisation: {
      href: '/templates/fmafs-home',
      logoSrc: '/images/coat-of-arms.png',
      namePrefix: 'Federal Republic of Nigeria',
      name: 'Federal Ministry of Agriculture and Food Security',
    },
    groups: [
      {
        heading: 'Ministry',
        links: [
          { label: 'Programmes', href: '#programmes' },
          { label: 'Agencies & parastatals', href: '#agencies' },
          { label: 'Leadership', href: '#leadership' },
          { label: 'News & events', href: '#news' },
        ],
      },
      {
        heading: 'Services',
        links: [
          { label: 'Farmer input support', href: '/templates/fmafs-home/service/farmers' },
          { label: 'Agribusiness & investment', href: '/templates/fmafs-home/service/investors' },
          { label: 'Research & publications', href: '/templates/fmafs-home/service/researchers' },
          { label: 'Food price updates', href: '/templates/fmafs-home/service/citizens' },
        ],
      },
    ],
    contact: {
      email: 'info@agriculture.gov.ng',
      phone: { href: 'tel:+2349000000000', label: '+234 9 000 0000 (verify before publishing)' },
      address: {
        region: 'Abuja FCT',
        lines: 'FCDA Secretariat, Area 11, Garki, Abuja (verify before publishing)',
      },
    },
    social: [
      { platform: 'x', href: 'https://x.com', label: 'FMAFS on X' },
      { platform: 'facebook', href: 'https://facebook.com', label: 'FMAFS on Facebook' },
      { platform: 'instagram', href: 'https://instagram.com', label: 'FMAFS on Instagram' },
    ],
    legal: [
      { type: 'link', href: '/templates/fmafs-home/service/citizens', label: 'Privacy' },
      { type: 'link', href: '/templates/fmafs-home/service/citizens', label: 'Accessibility' },
      { type: 'cookie-settings', label: 'Cookie settings' },
    ],
    copyright: '© 2026 Federal Ministry of Agriculture and Food Security',
  },
};

export const fmafsServices: TemplateServiceStub[] = [
  {
    slug: 'farmers',
    title: 'Farmer input support & extension',
    summary:
      'Register for certified seeds, fertiliser allocation, tractor-hiring centres, and state extension visits.',
    department: 'Federal Department of Agriculture & Extension Services',
    requirements: [
      'National Identification Number (NIN)',
      'State and Local Government Area of farmland',
      'Cooperative or farmer association reference (if applicable)',
    ],
  },
  {
    slug: 'investors',
    title: 'Agribusiness & investment desk',
    summary:
      'Guidance on Special Agro-Industrial Processing Zones (SAPZ), agricultural land banks, and export quarantine clearance.',
    department: 'Department of Agribusiness and Market Development',
    requirements: [
      'CAC registration details',
      'Project brief and preferred commodity value chain',
    ],
  },
  {
    slug: 'researchers',
    title: 'Research, datasets & publications',
    summary:
      'Access agricultural research bulletins, Cadre Harmonisé food security briefings, and national crop statistics.',
    department: 'Agricultural Research Council of Nigeria (ARCN) & Planning',
    requirements: ['No registration required for public datasets'],
  },
  {
    slug: 'citizens',
    title: 'Food prices, safety & consumer information',
    summary:
      'Track market stabilisation measures, food reserve releases, and report counterfeit seeds or agro-chemicals.',
    department: 'National Agricultural Seeds Council (NASC) & Food Safety Desk',
    requirements: ['Location and product details when reporting fake inputs'],
  },
];

export const fmafsHero: HeroSectionProps = {
  tone: 'split',
  eyebrow: 'Federal Republic of Nigeria · FMAFS',
  title: 'Feeding Nigeria, growing prosperity',
  lead: 'Established in 1966 (formerly FMARD), the ministry empowers smallholder farmers, strengthens seed systems, and builds resilient national food supply chains.',
  stat: {
    value: '34 million',
    label: 'hectares of arable land under cultivation (sample data)',
  },
  actions: [
    { label: 'Find a programme', href: '#programmes', variant: 'primary' },
    { label: 'Latest updates', href: '#news', variant: 'secondary' },
  ],
};

export const fmafsFarmerSpotlight = {
  heading: 'Backing every harvest from field to market',
  body: 'Across all 36 states and the FCT, federal extension teams, research institutes, and cooperative support programmes help smallholder and commercial growers raise yields, cut post-harvest losses, and access reliable markets.',
  image: {
    src: '/templates/fmafs-home/hero-1600.webp',
    srcSet: '/templates/fmafs-home/hero-800.webp 800w, /templates/fmafs-home/hero-1600.webp 1600w',
    alt: 'A Nigerian farmer inspecting ripe golden maize ears in a sunlit green field at golden hour',
    width: 1600,
    height: 900,
  },
  cta: { label: 'Explore farmer support', href: '/templates/fmafs-home/service/farmers' },
  secondary: { label: 'View flagship programmes', href: '#programmes' },
};

export const fmafsFarmlandInfographic: PhotoInfographicProps = {
  id: 'farmland',
  heading: 'How our land feeds the nation',
  headline: {
    value: '34 million',
    label: 'hectares of arable land under cultivation',
  },
  layout: 'stacked',
  image: {
    src: '/templates/fmafs-home/info-farmland-pie-1600.webp',
    srcSet:
      '/templates/fmafs-home/info-farmland-pie-800.webp 800w, /templates/fmafs-home/info-farmland-pie-1600.webp 1600w',
    width: 1600,
    height: 1200,
  },
  callouts: [
    {
      value: '11.2M ha',
      label: 'Grazing & livestock',
      detail: 'Pasture & dairy',
      x: 4,
      y: 38,
      align: 'left',
      tone: 'dark',
    },
    {
      value: '36 states',
      label: 'Storage & processing',
      detail: 'Strategic silos',
      x: 50,
      y: 13,
      align: 'center',
      tone: 'light',
    },
    {
      value: '9.4M ha',
      label: 'Maize',
      detail: 'Savannah belt',
      x: 96,
      y: 28,
      align: 'right',
      tone: 'accent',
    },
    {
      value: '6.8M ha',
      label: 'Rice',
      detail: 'Irrigated paddies',
      x: 34,
      y: 86,
      align: 'center',
      tone: 'accent',
    },
    {
      value: '6.6M ha',
      label: 'Sorghum',
      detail: 'Northern belt',
      x: 96,
      y: 78,
      align: 'right',
      tone: 'dark',
    },
  ],
  source: 'Sample data for demonstration — replace with official figures.',
};

export const fmafsImpact: ImpactFiguresProps = {
  id: 'impact',
  heading: 'Ministry reach and output',
  intro: 'Headline indicators across federal input support, seed certification, and advisory services.',
  figures: [
    {
      value: '4.2M',
      label: 'farmers reached with input and advisory support',
      image: { src: '/templates/fmafs-home/impact-farmers-400.webp', width: 400, height: 300 },
    },
    {
      value: '68',
      label: 'improved climate-resilient seed varieties released',
      image: { src: '/templates/fmafs-home/impact-seeds-400.webp', width: 400, height: 300 },
    },
    {
      value: '12,500',
      label: 'active extension workers across states and FCT',
      image: { src: '/templates/fmafs-home/impact-extension-400.webp', width: 400, height: 300 },
    },
    {
      value: '18',
      label: 'research institutes and regulatory agencies',
      image: { src: '/templates/fmafs-home/impact-institutes-400.webp', width: 400, height: 300 },
    },
  ],
  source: 'Sample data for demonstration — replace with official figures.',
};

export const fmafsTasks: TaskItem[] = [
  {
    title: 'For farmers',
    description: 'Apply for subsidised inputs, tractor hiring, and local extension officer support.',
    href: '/templates/fmafs-home/service/farmers',
    image: {
      src: '/templates/fmafs-home/task-farmers-800.webp',
      alt: 'Expansive green agricultural crop field under open sky',
    },
  },
  {
    title: 'For agribusiness & investors',
    description: 'Explore agro-industrial processing zones, credit guarantees, and export clearance.',
    href: '/templates/fmafs-home/service/investors',
    image: {
      src: '/templates/fmafs-home/task-investors-800.webp',
      alt: 'Agricultural tractor operating across a wide cultivated field',
    },
  },
  {
    title: 'For researchers',
    description: 'Download food security assessments, soil surveys, and annual agricultural reports.',
    href: '/templates/fmafs-home/service/researchers',
    image: {
      src: '/templates/fmafs-home/task-researchers-800.webp',
      alt: 'Young green seedling sprouting from dark agricultural soil',
    },
  },
  {
    title: 'For citizens',
    description: 'Check food price stabilisation measures and report suspected counterfeit seeds.',
    href: '/templates/fmafs-home/service/citizens',
    image: {
      src: '/templates/fmafs-home/task-citizens-800.webp',
      alt: 'Woven basket of golden harvested grain stems',
    },
  },
];

export const fmafsProduceInfographic: PhotoInfographicProps = {
  id: 'produce',
  heading: 'What Nigeria grows',
  intro: 'Relative annual output across five core food crops supporting national nutrition and agro-industry.',
  layout: 'split',
  image: {
    src: '/templates/fmafs-home/info-produce-jars-1600.webp',
    srcSet:
      '/templates/fmafs-home/info-produce-jars-800.webp 800w, /templates/fmafs-home/info-produce-jars-1600.webp 1600w',
    width: 1600,
    height: 1200,
  },
  callouts: [
    { value: '10%', label: 'Sorghum', detail: '11M tonnes/yr', x: 14, y: 40, align: 'center', tone: 'dark' },
    { value: '14%', label: 'Rice', detail: '15M tonnes/yr', x: 32, y: 34, align: 'center', tone: 'light' },
    { value: '18%', label: 'Yam', detail: '20M tonnes/yr', x: 50, y: 28, align: 'center', tone: 'accent' },
    { value: '24%', label: 'Maize', detail: '26M tonnes/yr', x: 68, y: 22, align: 'center', tone: 'dark' },
    { value: '34%', label: 'Cassava', detail: '38M tonnes/yr', x: 86, y: 16, align: 'center', tone: 'accent' },
  ],
  source: 'Sample data for demonstration — replace with official figures.',
};

export const fmafsProgrammes = [
  {
    title: 'National Fadama Coordination Office (NG-CARES)',
    body: 'Strengthens food supply chains and protects livelihoods for vulnerable farming households through community assets, irrigation, and rural feeder roads.',
    href: '/templates/fmafs-home/service/farmers',
    imageSrc: '/templates/fmafs-home/prog-fadama-800.webp',
    imageAlt: 'Rural Nigerian women farmers transplanting rice seedlings in an irrigated paddy',
  },
  {
    title: 'National Programme for Food Security (NPFS)',
    body: 'Boosts rural household income and farm productivity by connecting smallholders with certified inputs, storage silos, and cooperative market off-takers.',
    href: '/templates/fmafs-home/service/farmers',
    imageSrc: '/templates/fmafs-home/prog-npfs-800.webp',
    imageAlt: 'A Nigerian agricultural extension officer with a tablet advising a smallholder farmer',
  },
  {
    title: 'National Food Security Council Initiatives',
    body: 'Coordinates strategic grain reserves, dry-season wheat and rice cultivation, and market price stabilisation across all 36 states and the FCT.',
    href: '/templates/fmafs-home/service/citizens',
    imageSrc: '/templates/fmafs-home/prog-council-800.webp',
    imageAlt: 'Two metal grain storage silos standing beside a golden wheat field under open skies',
  },
];

export const fmafsSeedToMarketInfographic: PhotoInfographicProps = {
  id: 'seed-to-market',
  heading: 'From seed to market',
  intro: 'How FMAFS programmes and partner agencies back farmers at every stage of the cropping calendar.',
  layout: 'stacked',
  image: {
    src: '/templates/fmafs-home/info-seed-to-market-1600.webp',
    srcSet:
      '/templates/fmafs-home/info-seed-to-market-800.webp 800w, /templates/fmafs-home/info-seed-to-market-1600.webp 1600w',
    width: 1600,
    height: 1200,
  },
  callouts: [
    {
      value: '01',
      label: 'Land preparation',
      detail: 'Tractor hiring and soil testing',
      x: 17,
      y: 68,
      align: 'center',
      tone: 'dark',
    },
    {
      value: '02',
      label: 'Certified seed',
      detail: 'NASC-verified drought-tolerant varieties',
      x: 35,
      y: 80,
      align: 'center',
      tone: 'light',
    },
    {
      value: '03',
      label: 'Germination & growth',
      detail: 'Extension visits and pest monitoring',
      x: 50,
      y: 20,
      align: 'center',
      tone: 'accent',
    },
    {
      value: '04',
      label: 'Harvest',
      detail: 'Mechanised threshing and post-harvest care',
      x: 70,
      y: 18,
      align: 'center',
      tone: 'dark',
    },
    {
      value: '05',
      label: 'Market access',
      detail: 'Commodity aggregation and rural roads',
      x: 87,
      y: 58,
      align: 'right',
      tone: 'accent',
    },
  ],
  source: 'Sample data for demonstration — replace with official figures.',
};

export const fmafsNews: NewsItem[] = [
  {
    title: 'EU–Nigeria twinning project reviews progress, seeks extension to consolidate gains in food security',
    date: '2026-12-04',
    summary:
      'Review teams in Abuja highlighted stronger phytosanitary inspection standards and urged a follow-on phase.',
    href: '/templates/fmafs-home/service/researchers',
    tag: 'Press release',
    image: {
      src: '/templates/fmafs-home/news-twinning-800.webp',
      alt: 'Rows of irrigated tomato plants growing inside a controlled agricultural research greenhouse',
      width: 800,
      height: 500,
    },
  },
  {
    title: 'At SeedConnect Africa 2026, Nigeria pushes regional seed trade and vows crackdown on fake seeds',
    date: '2026-11-25',
    summary:
      'The National Agricultural Seeds Council outlined electronic seed authentication to protect farmers.',
    href: '/templates/fmafs-home/service/citizens',
    tag: 'Seed policy',
    image: {
      src: '/templates/fmafs-home/news-seeds-800.webp',
      alt: 'Certified crop seeds displayed in woven sacks for quality grading',
      width: 800,
      height: 600,
    },
  },
  {
    title: 'Federal Government unveils measures to reduce food prices and strengthen food sovereignty',
    date: '2026-11-20',
    summary:
      'Targeted dry-season farming packages and strategic grain releases aim to ease household food costs.',
    href: '/templates/fmafs-home/service/citizens',
    tag: 'Market update',
    image: {
      src: '/templates/fmafs-home/market-800.webp',
      alt: 'Fresh red tomatoes and peppers displayed at an open-air Nigerian produce market',
      width: 800,
      height: 600,
    },
  },
  {
    title: 'Cadre Harmonisé assessment should not be turned into political propaganda, ministry warns',
    date: '2026-11-02',
    summary:
      'FMAFS reaffirmed data transparency and urged partners to focus on verified state-level nutrition action.',
    href: '/templates/fmafs-home/service/researchers',
    tag: 'Statement',
    image: {
      src: '/templates/fmafs-home/news-cadre-800.webp',
      alt: 'Traders and agricultural enumerators gathered around fresh produce tables in a regional market',
      width: 800,
      height: 500,
    },
  },
];

export const fmafsEvents = [
  {
    title: '48th Regular Meeting of the National Council on Agriculture and Food Security',
    date: '3–5 November 2026',
    location: 'Enugu State',
  },
  {
    title: 'National Council Sensitisation Walk & Stakeholder Exhibition',
    date: '4 November 2026',
    location: 'Enugu State',
  },
];

export const fmafsLeadership: LeadershipPerson[] = [
  {
    name: 'Name of Honourable Minister',
    role: 'Honourable Minister of Agriculture and Food Security',
    badge: 'Sample · Placeholder',
    href: '/templates/fmafs-home/service/citizens',
    photo: {
      src: '/templates/fmafs-home/leader-1-400.webp',
      alt: 'Sample executive portrait placeholder for the Honourable Minister',
    },
  },
  {
    name: 'Name of Minister of State',
    role: 'Honourable Minister of State for Agriculture and Food Security',
    badge: 'Sample · Placeholder',
    href: '/templates/fmafs-home/service/citizens',
    photo: {
      src: '/templates/fmafs-home/leader-2-400.webp',
      alt: 'Sample executive portrait placeholder for the Honourable Minister of State',
    },
  },
  {
    name: 'Name of Permanent Secretary',
    role: 'Permanent Secretary',
    badge: 'Sample · Placeholder',
    href: '/templates/fmafs-home/service/citizens',
    photo: {
      src: '/templates/fmafs-home/leader-3-400.webp',
      alt: 'Sample executive portrait placeholder for the Permanent Secretary',
    },
  },
];

export const fmafsAgencies = [
  { name: 'National Agricultural Seeds Council (NASC)', role: 'Seed certification & quality enforcement', href: '/templates/fmafs-home/service/citizens' },
  { name: 'Nigeria Agricultural Quarantine Service (NAQS)', role: 'Export & import phytosanitary inspection', href: '/templates/fmafs-home/service/investors' },
  { name: 'National Agricultural Extension and Research Liaison Services (NAERLS)', role: 'Farmer advisory & extension bulletins', href: '/templates/fmafs-home/service/farmers' },
  { name: 'Agricultural Research Council of Nigeria (ARCN)', role: 'National research institute coordination', href: '/templates/fmafs-home/service/researchers' },
  { name: 'Bank of Agriculture (BOA)', role: 'Agricultural credit and rural finance', href: '/templates/fmafs-home/service/investors' },
  { name: 'National Centre for Agricultural Mechanisation (NCAM)', role: 'Equipment testing & local fabrication', href: '/templates/fmafs-home/service/farmers' },
];

export const fmafsFaqs: FaqItem[] = [
  {
    question: 'How can smallholder farmers access federal input support?',
    answer:
      'Register through your state Ministry of Agriculture or recognised farmers cooperative with your NIN and farmland coordinates. Approved allocations are announced per planting season.',
  },
  {
    question: 'Where can I report suspected fake or uncertified seeds?',
    answer:
      'Report suspected counterfeit seeds or agro-chemicals to the National Agricultural Seeds Council (NASC) using the batch number and vendor location.',
  },
  {
    question: 'How do agribusinesses apply for export phytosanitary certificates?',
    answer:
      'Submit consignment inspection requests through the Nigeria Agricultural Quarantine Service (NAQS) prior to port clearance.',
  },
  {
    question: 'Are ministry research bulletins and Cadre Harmonisé reports public?',
    answer:
      'Yes. All published research reports, policy briefs, and statistical digests are free to download from the Publications desk.',
  },
];

// Verify exact street address and contact numbers with FMAFS before deploying live.
export const fmafsOffice: OfficeLocationProps = {
  id: 'office-location',
  heading: 'Ministry headquarters',
  directionsHref: 'https://www.openstreetmap.org/?mlat=9.0378&mlon=7.4995#map=15/9.0378/7.4995',
  contact: {
    email: { href: 'mailto:info@agriculture.gov.ng', label: 'info@agriculture.gov.ng' },
    phones: [{ href: 'tel:+2349000000000', label: '+234 9 000 0000 (verify before publishing)' }],
    addressLabel: 'Headquarters address (verify before publishing)',
    addresses: [
      {
        region: 'Abuja FCT',
        lines: 'FCDA Secretariat Complex, Area 11, Garki, Abuja',
      },
    ],
    openingHours: 'Monday to Friday, 8:00 am to 4:00 pm',
  },
};
