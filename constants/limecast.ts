/** LimeCast — RADIOLIME LTD. Static content only; no remote tracking. */

import type { ImageSourcePropType } from 'react-native';

import { AppImages } from './app-images';

/** Homepage quote block — edit copy without touching UI. */
export const HOME_QUOTE = {
  kicker: 'Words from the booth',
  body:
    'Great broadcasting is not louder — it is clearer. We shape silence, tempo, and truth so every hour feels inevitable.',
  attribution: 'RADIOLIME LTD',
  role: 'Studio philosophy',
} as const;

export const COMPANY = {
  name: 'RADIOLIME LTD',
  appName: 'LimeCast',
  tagline: 'Studio-grade radio broadcasting, crafted with care.',
  email: 'hello@radiolime.studio',
  phone: '+44 20 7946 0958',
  address: 'Broadcast House, 12 Lime Wharf, London, UK',
  website: 'https://radiolime.studio',
  registrationNote: 'Registered in England & Wales.',
} as const;

export const SERVICE_HOURS = {
  lines: [
    { day: 'Monday – Friday', hours: '09:00 – 18:00 (GMT)' },
    { day: 'Saturday', hours: '10:00 – 14:00 (GMT)' },
    { day: 'Sunday & public holidays', hours: 'Closed — email only' },
  ],
  note: 'We reply to messages during business hours. Outside those times, we respond on the next working day.',
} as const;

export const CONTACT_FAQ = [
  {
    q: 'How do I place a service order?',
    a: 'Use the Order tab to choose a focus area, select your services, then confirm. A PDF summary is generated when you confirm — we recommend creating a local profile first.',
  },
  {
    q: 'Is my data stored in the cloud?',
    a: 'No. LimeCast keeps your profile and preferences on your device only. We do not send your data to RADIOLIME LTD servers from this app.',
  },
  {
    q: 'Can I contact you without a profile?',
    a: 'Yes. Email us anytime using the address below. A profile is only needed for PDF order confirmations inside the app.',
  },
  {
    q: 'Do you offer emergency broadcast support?',
    a: 'For urgent enquiries, email with “URGENT” in the subject and we will prioritise during service hours.',
  },
] as const;

/** Tab / drawer heroes — each uses a different bundled file than other screens. */
export const IMAGES = {
  logo: AppImages.logo,
  heroHome: AppImages.heroHome,
  heroDrawer: AppImages.heroDrawer,
  heroShows: AppImages.heroShows,
} as const;

/** Unique bundled art per row — each slot maps to its own file (no reuse). */
export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  image: ImageSourcePropType;
  /** Short label for the order UI (e.g. “Mix & master”). */
  detail: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  detail: string;
};

/** Order flow hero — unique file vs home / blog / category cards. */
export const ORDER_PAGE_HERO: ImageSourcePropType = AppImages.orderPageHero;

/** Details step accent — unique vs other order art. */
export const ORDER_DETAILS_HERO: ImageSourcePropType = AppImages.orderDetailsHero;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'broadcast',
    title: 'Broadcast',
    subtitle: 'Transmission & coverage',
    image: AppImages.catBroadcast,
    detail: 'From multiplex design to launch playbooks — your signal, architected.',
  },
  {
    id: 'production',
    title: 'Production',
    subtitle: 'Sound & storytelling',
    image: AppImages.catProduction,
    detail: 'Vocal chains, beds, and sonic identity crafted for broadcast.',
  },
  {
    id: 'studio',
    title: 'Studio',
    subtitle: 'Space & equipment',
    image: AppImages.catStudio,
    detail: 'Acoustics, monitoring, and OB kits tuned for critical listening.',
  },
  {
    id: 'consulting',
    title: 'Consulting',
    subtitle: 'Strategy & compliance',
    image: AppImages.catConsulting,
    detail: 'Audience strategy, licensing clarity, and sustainable growth.',
  },
];

/** Home Expertise strip — distinct files from `SERVICE_CATEGORIES[].image` (order flow). */
export const HOME_EXPERTISE_CATEGORY_IMAGES: Record<ServiceCategory['id'], ImageSourcePropType> = {
  broadcast: AppImages.homeExpertiseBroadcast,
  production: AppImages.homeExpertiseProduction,
  studio: AppImages.homeExpertiseStudio,
  consulting: AppImages.homeExpertiseConsulting,
};

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'fm-dab',
    categoryId: 'broadcast',
    title: 'FM / DAB distribution planning',
    description: 'Coverage modelling, multiplex planning, and launch coordination.',
    image: AppImages.svcFmDab,
    detail: 'Maps · multiplex · rollout',
  },
  {
    id: 'streaming',
    categoryId: 'broadcast',
    title: 'Streaming stack design',
    description: 'Low-latency HLS / Icecast architecture tailored to your audience.',
    image: AppImages.svcStreaming,
    detail: 'Encoders · CDN · failover',
  },
  {
    id: 'voice',
    categoryId: 'production',
    title: 'Voice production & mastering',
    description: 'Dialogue edit, loudness standards, and polished delivery.',
    image: AppImages.svcVoice,
    detail: 'LUFS · dialogue · polish',
  },
  {
    id: 'jingles',
    categoryId: 'production',
    title: 'Sonic identity & jingles',
    description: 'Memorable IDs, beds, and transitions aligned with your brand.',
    image: AppImages.svcJingles,
    detail: 'IDs · beds · transitions',
  },
  {
    id: 'booth',
    categoryId: 'studio',
    title: 'Booth & acoustic treatment',
    description: 'Room tuning, isolation, and monitoring for critical listening.',
    image: AppImages.svcBooth,
    detail: 'Isolation · tuning · monitors',
  },
  {
    id: 'remote',
    categoryId: 'studio',
    title: 'Remote kits & OB support',
    description: 'Field kits, redundancy paths, and on-site engineering.',
    image: AppImages.svcRemote,
    detail: 'OB · redundancy · field',
  },
  {
    id: 'licensing',
    categoryId: 'consulting',
    title: 'Licensing & compliance',
    description: 'Ofcom-aligned guidance and documentation support.',
    image: AppImages.svcLicensing,
    detail: 'Compliance · frameworks',
  },
  {
    id: 'growth',
    categoryId: 'consulting',
    title: 'Audience growth workshops',
    description: 'Programming cadence, partnerships, and digital touchpoints.',
    image: AppImages.svcGrowth,
    detail: 'Cadence · partnerships',
  },
];

export type ShowSlot = {
  id: string;
  title: string;
  host: string;
  time: string;
  day: string;
  tagline: string;
  /** Ionicons glyph name — used on the Shows screen. */
  icon: 'radio-outline' | 'pulse-outline' | 'moon-outline' | 'people-outline';
};

export const SHOW_SCHEDULE: ShowSlot[] = [
  {
    id: '1',
    title: 'Lime Morning',
    host: 'Maya Chen',
    time: '06:00 – 10:00',
    day: 'Weekdays',
    tagline: 'Sunrise stories & warm grooves',
    icon: 'radio-outline',
  },
  {
    id: '2',
    title: 'Midday Signal',
    host: 'Jon Ellis',
    time: '12:00 – 15:00',
    day: 'Weekdays',
    tagline: 'News, culture, and midday clarity',
    icon: 'pulse-outline',
  },
  {
    id: '3',
    title: 'Afterglow',
    host: 'Sofia Ruiz',
    time: '18:00 – 21:00',
    day: 'Daily',
    tagline: 'Evening texture & deep cuts',
    icon: 'moon-outline',
  },
  {
    id: '4',
    title: 'Weekend Frequency',
    host: 'Collective',
    time: '10:00 – 14:00',
    day: 'Sat & Sun',
    tagline: 'Rotating guests & surprise takeovers',
    icon: 'people-outline',
  },
];

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'Why quiet moments make louder radio',
    excerpt: 'Pacing, breath, and the art of letting the music speak.',
    date: '12 Mar 2025',
    image: AppImages.blog1,
    body:
      'Great radio is not only what you say—it is what you leave unsaid. We explore how intentional silence, thoughtful transitions, and human pacing create trust with listeners.\n\nAt RADIOLIME LTD, we treat every hour as a narrative arc: open with clarity, build with curiosity, and close with warmth.',
  },
  {
    id: '2',
    title: 'Building a resilient streaming backbone',
    excerpt: 'Redundancy paths that keep your signal steady when the unexpected hits.',
    date: '28 Feb 2025',
    image: AppImages.blog2,
    body:
      'Listeners expect continuity. This note outlines failover strategies, encoder hygiene, and monitoring rituals we recommend for professional broadcasters.\n\nNo pricing or vendor lock-in—just engineering patterns you can discuss with your team.',
  },
  {
    id: '3',
    title: 'The LimeCast design language',
    excerpt: 'How we shape interfaces that feel like a well-mastered studio.',
    date: '10 Feb 2025',
    image: AppImages.blog3,
    body:
      'Typography, motion, and contrast should feel as intentional as a fader move. LimeCast is our love letter to broadcasters who care about craft.\n\nWe keep the app calm, local-first, and respectful of your privacy.',
  },
];

export const HUMAN_EMOJIS = ['🧑', '👤', '🧔', '👩', '🧓', '👴', '👵', '🧑‍🎤', '🧑‍💼'] as const;
