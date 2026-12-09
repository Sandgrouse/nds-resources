import type {
  FaqItem,
  HeroSectionProps,
  ImpactFiguresProps,
  LeadershipPerson,
  NewsItem,
  OfficeLocationProps,
  PhotoInfographicProps,
  StoryStepItem,
  TaskItem,
} from '../../patterns';
import type { TemplateServiceStub, TemplateShellConfig } from '../types';

export const fctwbShell: TemplateShellConfig = {
  accent: 'blue',
  showCookieBanner: true,
  privacyHref: '/templates/fctwb-home/service/online-account',
  announcement: {
    message: 'Burst pipe or no water supply? Call our 24/7 emergency hotline:',
    linkHref: 'tel:+2348059710600',
    linkText: '+234 805 971 0600',
  },
  organisation: {
    type: 'agency',
    name: 'FCT Water Board',
    href: '/templates/fctwb-home',
    homeLabel: 'FCT Water Board home',
  },
  navigationItems: [
    {
      label: 'Pay & account',
      subMenu: {
        type: 'rich',
        heading: 'Customer account & billing',
        links: [
          {
            label: 'Manage account online',
            href: '/templates/fctwb-home/service/online-account',
            description: 'View statements, track consumption, and update contact details.',
          },
          {
            label: 'Pay water bills',
            href: '/templates/fctwb-home/service/pay-bill',
            description: 'Settle monthly water bills securely using your customer ID.',
          },
          {
            label: 'Validate account',
            href: '/templates/fctwb-home/service/validate-account',
            description: 'Confirm property meter mapping and account status.',
          },
          {
            label: 'Validate RRR',
            href: '/templates/fctwb-home/service/validate-rrr',
            description: 'Verify a Remita Retrieval Reference before or after payment.',
          },
        ],
      },
    },
    { label: 'Services', href: '#services' },
    { label: 'Supply status', href: '#supply-status' },
    { label: 'News', href: '#news' },
    {
      label: 'Help & support',
      subMenu: {
        type: 'list',
        links: [
          { label: 'FAQs', href: '#faq' },
          { label: 'Report a leakage', href: '/templates/fctwb-home/service/report-leak' },
          { label: 'Contact & office hours', href: '#office-location' },
        ],
      },
    },
  ],
  footerLayout: 'two-tone',
  footer: {
    organisation: {
      href: '/templates/fctwb-home',
      logoSrc: '/images/coat-of-arms.png',
      namePrefix: 'Federal Capital Territory Administration',
      name: 'FCT Water Board',
    },
    groups: [
      {
        heading: 'Customer services',
        links: [
          { label: 'Pay water bills', href: '/templates/fctwb-home/service/pay-bill' },
          { label: 'Validate account or RRR', href: '/templates/fctwb-home/service/validate-rrr' },
          { label: 'Apply for water meter', href: '/templates/fctwb-home/service/apply-meter' },
          { label: 'Report a leakage', href: '/templates/fctwb-home/service/report-leak' },
        ],
      },
      {
        heading: 'Board information',
        links: [
          { label: 'Our services', href: '#services' },
          { label: 'District supply status', href: '#supply-status' },
          { label: 'Water-saving tips', href: '#save-water' },
          { label: 'FAQs', href: '#faq' },
        ],
      },
    ],
    contact: {
      email: 'info@fctwb.gov.ng',
      phone: { href: 'tel:+2348059710600', label: '+234 805 971 0600' },
      address: {
        region: 'Abuja FCT',
        lines: 'No. 7/9 Orlu Street, Area 3, P.M.B. 164, Garki, Abuja',
      },
    },
    legal: [
      { type: 'link', href: '#faq', label: 'Customer charter' },
      { type: 'link', href: '#office-location', label: 'Accessibility' },
      { type: 'cookie-settings', label: 'Cookie settings' },
    ],
    copyright: '© 2026 Federal Capital Territory (FCT) Water Board, Abuja',
  },
};

export const fctwbServices: TemplateServiceStub[] = [
  {
    slug: 'online-account',
    title: 'Manage your account online',
    summary: 'Sign in to check balances, download monthly water bills, and track meter readings.',
    department: 'Commercial & Billing Directorate',
    requirements: ['FCT Water Board Customer Account Number', 'Registered email or mobile phone number'],
  },
  {
    slug: 'pay-bill',
    title: 'Pay your water bill',
    summary: 'Generate a payment reference (RRR) and settle residential or commercial water bills online.',
    department: 'Revenue & Treasury Unit',
    requirements: ['Customer Account Number', 'Latest bill amount or outstanding balance'],
  },
  {
    slug: 'validate-account',
    title: 'Validate your account',
    summary: 'Confirm your property address, tariff category, and active connection details before payment.',
    department: 'Customer Care Desk',
    requirements: ['Customer Account Number or Meter Number'],
  },
  {
    slug: 'validate-rrr',
    title: 'Validate a Remita Retrieval Reference (RRR)',
    summary: 'Verify an existing RRR payment code and confirm receipt status.',
    department: 'Revenue & Treasury Unit',
    requirements: ['12-digit Remita Retrieval Reference (RRR)'],
  },
  {
    slug: 'consumption-calculator',
    title: 'Water consumption calculator',
    summary: 'Estimate monthly household or commercial water usage and expected tariff band.',
    department: 'Metering & Tariff Advisory',
    requirements: ['Previous and current meter readings (in cubic metres)'],
  },
  {
    slug: 'apply-meter',
    title: 'Apply for a water meter',
    summary: 'Request a new metered water connection or replacement of a faulty meter in the FCT.',
    department: 'Operations & Metering Directorate',
    requirements: ['Proof of property allocation or tenancy', 'Valid means of identification', 'Site sketch / district details'],
  },
  {
    slug: 'report-leak',
    title: 'Report a leakage or burst pipe',
    summary: 'Log a burst main, street leak, or low-pressure incident for rapid field team dispatch.',
    department: '24/7 Emergency Maintenance Desk (+234 805 971 0600)',
    requirements: ['District, street name, and nearest landmark', 'Contact phone number for field follow-up'],
  },
];

export const fctwbHero: HeroSectionProps = {
  tone: 'split',
  eyebrow: 'Federal Capital Territory Water Board',
  title: 'Clean water for every home in the FCT',
  lead: 'Delivering safe, reliable potable water across Abuja — manage your account, pay bills, apply for a meter, or report a leak in seconds.',
};

export const fctwbWaterInfographic = {
  image: {
    src: '/templates/fctwb-home/info-water-system-1600.webp',
    srcSet:
      '/templates/fctwb-home/info-water-system-800.webp 800w, /templates/fctwb-home/info-water-system-1600.webp 1600w',
    width: 1600,
    height: 1200,
  },
  callouts: [
    {
      value: 'Lower Usuma',
      label: 'Raw water reservoir',
      detail: 'Treatment phases I–IV',
      x: 52,
      y: 11,
      align: 'center' as const,
      tone: 'light' as const,
    },
    {
      value: '720M L/day',
      label: 'Plant capacity',
      detail: 'Filtered potable water',
      x: 4,
      y: 34,
      align: 'left' as const,
      tone: 'accent' as const,
    },
    {
      value: '28 districts',
      label: 'Distribution mains',
      detail: 'City & satellite towns',
      x: 16,
      y: 84,
      align: 'left' as const,
      tone: 'dark' as const,
    },
    {
      value: '145,000+',
      label: 'Metered connections',
      detail: 'Homes & estates',
      x: 82,
      y: 84,
      align: 'right' as const,
      tone: 'accent' as const,
    },
    {
      value: '24/7 Desk',
      label: 'Emergency dispatch',
      detail: '+234 805 971 0600',
      x: 96,
      y: 35,
      align: 'right' as const,
      tone: 'dark' as const,
    },
  ],
  source: 'Sample data for demonstration — replace with official FCT Water Board engineering figures.',
};

export const fctwbQuickActions = [
  { label: 'Pay a bill', href: '/templates/fctwb-home/service/pay-bill', variant: 'primary' as const },
  { label: 'Report a leak', href: '/templates/fctwb-home/service/report-leak', variant: 'secondary' as const },
  { label: 'Apply for a meter', href: '/templates/fctwb-home/service/apply-meter', variant: 'outline' as const },
];

export const fctwbTasks: TaskItem[] = [
  {
    title: 'Manage your account online',
    description: 'View current balances, past statements, and meter history.',
    href: '/templates/fctwb-home/service/online-account',
  },
  {
    title: 'Pay your water bill',
    description: 'Settle your monthly water bill quickly without queues.',
    href: '/templates/fctwb-home/service/pay-bill',
  },
  {
    title: 'Validate your account or RRR',
    description: 'Confirm your customer ID or verify a Remita Retrieval Reference.',
    href: '/templates/fctwb-home/service/validate-rrr',
  },
  {
    title: 'Water consumption calculator',
    description: 'Estimate monthly volume and tariff band from meter readings.',
    href: '/templates/fctwb-home/service/consumption-calculator',
  },
  {
    title: 'Apply for a water meter',
    description: 'Request a new residential or commercial metered connection.',
    href: '/templates/fctwb-home/service/apply-meter',
  },
  {
    title: 'Report a leakage',
    description: 'Alert our maintenance team to burst mains or street leaks.',
    href: '/templates/fctwb-home/service/report-leak',
  },
];

export const fctwbUtilityServices = [
  {
    title: 'Potable water supply',
    body: 'Treated drinking water meeting national and WHO standards, distributed across FCT residential and commercial districts.',
    imageSrc: '/templates/fctwb-home/tap-800.webp',
    imageAlt: 'Clear treated drinking water pouring from a stainless steel kitchen tap into a glass',
    href: '/templates/fctwb-home/service/online-account',
  },
  {
    title: 'Water tanker service',
    body: 'Scheduled bulk potable water delivery for estates, hospitals, and areas undergoing pipeline maintenance.',
    imageSrc: '/templates/fctwb-home/tanker-800.webp',
    imageAlt: 'Clean white and blue municipal water tanker truck parked on an Abuja street',
    href: '/templates/fctwb-home/service/apply-meter',
  },
  {
    title: 'Water quality analysis',
    body: 'Laboratory testing and routine monitoring at Lower Usuma Dam and distribution reservoirs.',
    imageSrc: '/templates/fctwb-home/treatment-plant-800.webp',
    imageAlt: 'Modern municipal water treatment sedimentation basins and inspection walkway',
    href: '/templates/fctwb-home/service/validate-account',
  },
  {
    title: 'Water connection service',
    body: 'Technical inspection and tie-in to FCT distribution mains for new buildings and estates.',
    imageSrc: '/templates/fctwb-home/connection-800.webp',
    imageAlt: 'Water distribution pipe fittings prepared for municipal service connection',
    href: '/templates/fctwb-home/service/apply-meter',
  },
  {
    title: 'Urban borehole regulation',
    body: 'Permitting, hydro-geological compliance, and groundwater protection across the Federal Capital Territory.',
    imageSrc: '/templates/fctwb-home/borehole-800.webp',
    imageAlt: 'Green manual borehole water pump installation in daylight',
    href: '/templates/fctwb-home/service/validate-account',
  },
  {
    title: 'Raw water supply',
    body: 'Regulated raw water abstraction and supply agreements for industrial and agricultural users.',
    imageSrc: '/templates/fctwb-home/raw-water-800.webp',
    imageAlt: 'Raw water reservoir spillway flowing into supply channels',
    href: '/templates/fctwb-home/service/online-account',
  },
];

export type DistrictSupplyStatus = {
  district: string;
  zone: string;
  status: 'Normal supply' | 'Reduced pressure' | 'Maintenance';
  variant: 'success' | 'warning' | 'error';
  updated: string;
};

export const fctwbDistrictStatus: DistrictSupplyStatus[] = [
  { district: 'Garki (Areas 1–11)', zone: 'Phase 1', status: 'Normal supply', variant: 'success', updated: 'Today, 07:00' },
  { district: 'Wuse I & II', zone: 'Phase 1', status: 'Normal supply', variant: 'success', updated: 'Today, 07:00' },
  { district: 'Maitama', zone: 'Phase 1', status: 'Normal supply', variant: 'success', updated: 'Today, 07:00' },
  { district: 'Asokoro', zone: 'Phase 1', status: 'Normal supply', variant: 'success', updated: 'Today, 07:00' },
  { district: 'Gwarinpa', zone: 'Phase 2', status: 'Reduced pressure', variant: 'warning', updated: 'Today, 06:30' },
  { district: 'Kubwa', zone: 'Satellite town', status: 'Maintenance', variant: 'error', updated: 'Today, 06:00' },
  { district: 'Lugbe', zone: 'Airport corridor', status: 'Normal supply', variant: 'success', updated: 'Today, 07:00' },
];

export const fctwbImpact: ImpactFiguresProps = {
  id: 'impact',
  heading: 'Service delivery overview',
  intro: 'Sample operational metrics — replace with live figures from FCT Water Board engineering reports.',
  figures: [
    {
      value: '720M L',
      label: 'daily treatment plant capacity',
      image: { src: '/templates/fctwb-home/impact-treatment-400.webp', width: 400, height: 300 },
    },
    {
      value: '145,000+',
      label: 'active metered and billed connections',
      image: { src: '/templates/fctwb-home/impact-meters-400.webp', width: 400, height: 300 },
    },
    {
      value: '< 24 hrs',
      label: 'target emergency leak response',
      image: { src: '/templates/fctwb-home/impact-response-400.webp', width: 400, height: 300 },
    },
    {
      value: '28',
      label: 'FCT districts and satellite towns covered',
      image: { src: '/templates/fctwb-home/impact-districts-400.webp', width: 400, height: 300 },
    },
  ],
  source: 'Sample data for demonstration — replace with official figures.',
};

export const fctwbWaterJourneyInfographic: PhotoInfographicProps = {
  id: 'water-journey',
  heading: 'From Lower Usuma Dam to your tap',
  intro: 'Five quality-controlled infrastructure stages bring treated potable water from raw catchment reservoirs to homes and businesses across Abuja.',
  layout: 'stacked',
  image: {
    src: '/templates/fctwb-home/info-water-journey-1600.webp',
    srcSet:
      '/templates/fctwb-home/info-water-journey-800.webp 800w, /templates/fctwb-home/info-water-journey-1600.webp 1600w',
    width: 1600,
    height: 1200,
  },
  callouts: [
    {
      value: '01',
      label: 'Catchment dam',
      detail: 'Lower Usuma & Gurara raw storage',
      x: 15,
      y: 22,
      align: 'center',
      tone: 'dark',
    },
    {
      value: '02',
      label: 'Filtration basins',
      detail: 'Sedimentation & WHO chlorination',
      x: 34,
      y: 72,
      align: 'center',
      tone: 'light',
    },
    {
      value: '03',
      label: 'Laboratory audits',
      detail: 'Routine turbidity & pH verification',
      x: 53,
      y: 24,
      align: 'center',
      tone: 'accent',
    },
    {
      value: '04',
      label: 'District storage',
      detail: 'Elevated tanks & zonal boosters',
      x: 74,
      y: 20,
      align: 'center',
      tone: 'dark',
    },
    {
      value: '05',
      label: 'Metered delivery',
      detail: '145,000+ connected properties',
      x: 86,
      y: 82,
      align: 'right',
      tone: 'accent',
    },
  ],
  source: 'Sample infrastructure illustration for template demonstration.',
};

export const fctwbNews: NewsItem[] = [
  {
    title: 'Planned valve maintenance in Kubwa Phase 3 this weekend',
    date: '2026-12-03',
    summary: 'Sample news item: Engineers will replace a trunk valve between 8:00 am and 4:00 pm; tanker support is available.',
    href: '/templates/fctwb-home/service/report-leak',
    tag: 'Sample notice',
    image: {
      src: '/templates/fctwb-home/news-valve-800.webp',
      alt: 'Municipal steel water pipeline valve and industrial fittings during maintenance',
      width: 800,
      height: 500,
    },
  },
  {
    title: 'How to verify your RRR before paying your monthly water bill',
    date: '2026-11-24',
    summary: 'Sample news item: Use the official validation portal to confirm your account mapping and prevent payment delays.',
    href: '/templates/fctwb-home/service/validate-rrr',
    tag: 'Sample guide',
    image: {
      src: '/templates/fctwb-home/news-billing-800.webp',
      alt: 'Resident checking utility account billing and payment reference on a smartphone',
      width: 800,
      height: 500,
    },
  },
  {
    title: 'Water quality monitoring report published for Lower Usuma treatment phases',
    date: '2026-11-12',
    summary: 'Sample news item: Routine laboratory audits confirm turbidity and chlorine residuals remain within national standards.',
    href: '/templates/fctwb-home/service/validate-account',
    tag: 'Sample report',
    image: {
      src: '/templates/fctwb-home/news-lab-800.webp',
      alt: 'Clean laboratory flasks used to test treated drinking water samples',
      width: 800,
      height: 500,
    },
  },
];

export const fctwbWaterSavingSteps: StoryStepItem[] = [
  {
    title: 'Fix dripping taps early',
    description: 'A single worn washer can waste over 20 litres of treated water every day.',
  },
  {
    title: 'Check toilet cisterns',
    description: 'Listen for silent cistern leaks and service faulty float valves promptly.',
  },
  {
    title: 'Water gardens at dusk',
    description: 'Water plants early morning or evening so moisture does not evaporate quickly.',
  },
  {
    title: 'Report street leaks fast',
    description: 'Call +234 805 971 0600 immediately when you spot a burst pipe on your street.',
  },
];

export const fctwbAppShowcase = {
  badge: 'FCT Waterboard Mobile App',
  heading: 'Manage your water account anywhere on the go',
  lead: 'The FCT Waterboard mobile app puts self-service billing, instant Remita RRR checks, consumption tracking, and street-leak GPS reporting in your pocket.',
  highlights: [
    'View monthly statements and track cubic-metre usage over time',
    'Generate and verify RRR payment codes with instant digital receipts',
    'Pin burst pipes or low-pressure areas directly for Area 3 field teams',
  ],
  image: {
    src: '/templates/fctwb-home/mobile-app-mockup-1200.webp',
    srcSet:
      '/templates/fctwb-home/mobile-app-mockup-800.webp 800w, /templates/fctwb-home/mobile-app-mockup-1200.webp 1200w',
    alt: 'Studio mockup of a smartphone showing the FCT Water Board blue-and-white utility dashboard app',
    width: 1200,
    height: 900,
  },
};

export const fctwbAbout = {
  heading: 'Committed to delivering excellent service',
  overview:
    'The Federal Capital Territory Water Board oversees sustainable, equitable access to safe potable water across Abuja municipal districts and satellite towns — working continuously with communities and engineering teams to meet growing urban demand.',
  actingGm: 'Mrs. Chinyere Elechi Arayi',
  vision:
    'To be a world-class water utility which is consistent in excellent service delivery and uncompromising in the quality of its product — potable water.',
  mission:
    'To provide the residents of the Federal Capital Territory with potable water using the best of industry technology and a highly skilled workforce to provide exceptional services.',
};

export const fctwbLeadership: LeadershipPerson[] = [
  {
    name: 'Mrs. Chinyere Elechi Arayi',
    role: 'Acting General Manager, FCT Water Board',
    badge: 'FCTWB',
    href: '#about',
    photo: {
      src: '/templates/fctwb-home/leader-gm-400.webp',
      alt: 'Sample executive placeholder portrait for the Acting General Manager',
    },
  },
  {
    name: 'Head of Operations & Treatment',
    role: 'Production, Lower Usuma Dam & Distribution Mains',
    badge: 'Sample · Placeholder',
    href: '#services',
    photo: {
      src: '/templates/fctwb-home/leader-ops-400.webp',
      alt: 'Sample placeholder portrait for Operations and Treatment directorate',
    },
  },
  {
    name: 'Head of Commercial & Customer Care',
    role: 'Billing, Metering & 24/7 Emergency Desk',
    badge: 'Sample · Placeholder',
    href: '#self-service',
    photo: {
      src: '/templates/fctwb-home/leader-comm-400.webp',
      alt: 'Sample placeholder portrait for Commercial and Customer Care directorate',
    },
  },
];

export const fctwbFaqs: FaqItem[] = [
  {
    question: 'How do I pay my FCT Water Board bill online?',
    answer:
      'Open "Pay your water bill", enter your Customer Account Number to validate your property, generate an RRR, and complete payment via card or bank transfer.',
  },
  {
    question: 'How can I validate my account or RRR before paying?',
    answer:
      'Use the Validate Account or Validate RRR task from the homepage to confirm the registered address and reference number match your bill.',
  },
  {
    question: 'How long does a new water meter application take?',
    answer:
      'After submitting proof of allocation and site details, technical inspection is scheduled before meter installation and account activation.',
  },
  {
    question: 'Who do I call for a burst pipe or emergency outside office hours?',
    answer:
      'Call the 24/7 customer emergency hotline on +234 805 971 0600 or email customercare@fctwb.gov.ng.',
  },
];

export const fctwbOffice: OfficeLocationProps = {
  id: 'office-location',
  heading: 'Headquarters & customer care',
  directionsHref: 'https://www.openstreetmap.org/?mlat=9.0298&mlon=7.4864#map=16/9.0298/7.4864',
  contact: {
    email: { href: 'mailto:info@fctwb.gov.ng', label: 'info@fctwb.gov.ng (customercare@fctwb.gov.ng)' },
    phones: [{ href: 'tel:+2348059710600', label: '+234 805 971 0600 (24/7 Emergency)' }],
    addressLabel: 'Office address',
    addresses: [
      {
        region: 'Abuja FCT',
        lines: 'No. 7/9 Orlu Street, Area 3, P.M.B. 164, Garki, Abuja',
      },
    ],
    openingHours: 'Monday to Friday, 8:00 am to 4:00 pm',
  },
};
