export interface HeroMetaItem {
  id: string;
  label: string;
  value: string;
  tabular?: boolean;
}

export interface HeroPillar {
  label: string;
  href: string;
}

export const HERO_SOCIALS = {
  instagramHandle: '@desoc.kkwieer',
  instagramUrl: 'https://www.instagram.com/desoc.kkwieer',
} as const;

export const HERO_HEADLINE = {
  brandCode: 'DESOC',
  intro: 'is the Design Society of CS & Design Engineering, bridging',
  domains: [
    { glyph: '✦', label: 'Design' },
    { glyph: '◈', label: 'Games' },
    { glyph: '⌘', label: 'Code' },
  ],
  connector: 'through',
  pillars: [
    { label: '(workshops)', href: '/events' },
    { label: '(competitions)', href: '/events' },
    { label: '(events)', href: '/events' },
  ] satisfies HeroPillar[],
} as const;

export const HERO_DESCRIPTION = {
  leadStrong: 'DESOC (Design Society)',
  body: 'is the official student club of the Computer Science & Design Engineering Department. Led by a dedicated team of CSD students, we bring together creative minds passionate about design, technology, and innovation, offering open-for-all workshops, competitions, events, and collaborative projects across UI/UX, graphic & product design, game development, and digital creativity.',
} as const;

export const HERO_METADATA: HeroMetaItem[] = [
  {
    id: 'established',
    label: 'ESTABLISHED',
    value: '2024',
    tabular: true,
  },
  {
    id: 'department',
    label: 'DEPARTMENT',
    value: 'CSD · KKWIEER',
    tabular: false,
  },
  {
    id: 'team',
    label: 'TEAM',
    value: '30+ Members',
    tabular: true,
  },
];

export const HERO_DISCIPLINES: string[] = [
  'UI/UX Design',
  'Game Design',
  'Product & Graphic Design',
  'Creative Coding',
  'Digital Creativity',
];

export const HERO_STICKERS = {
  leftBadge: '✦ NO BORING UI',
  rightInstagram: HERO_SOCIALS.instagramHandle,
  rightDrag: '+ Drag me!',
} as const;

export const HERO_TEAM_IMAGE_ALT =
  'DESOC Core Committee and Team Members at KKWIEER';
