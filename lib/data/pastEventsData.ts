import type { PastEvent } from '@/types/events';

// Pre-optimized WebP derivatives generated from src/assets/ via:
// `node scripts/prepare-event-images.mjs`
const desocInstall1 = '/images/events/desoc_install_jpg/desoc_install1.webp';
const desocInstall2 = '/images/events/desoc_install_jpg/desoc_install2.webp';
const desocInstall3 = '/images/events/desoc_install_jpg/desoc_install3.webp';
const desocInstall4 = '/images/events/desoc_install_jpg/desoc_install4.webp';
const desocInstall5 = '/images/events/desoc_install_jpg/desoc_install5.webp';
const desocInstall6 = '/images/events/desoc_install_jpg/desoc_install6.webp';
const desocInstall7 = '/images/events/desoc_install_jpg/desoc_install7.webp';
const desocInstall8 = '/images/events/desoc_install_jpg/desoc_install8.webp';
const desocInstall9 = '/images/events/desoc_install_jpg/desoc_install9.webp';
const desocInstall10 = '/images/events/desoc_install_jpg/desoc_install10.webp';
const desocInstall11 = '/images/events/desoc_install_jpg/desoc_install11.webp';
const desocInstall12 = '/images/events/desoc_install_jpg/desoc_install12.webp';
const desocInstall13 = '/images/events/desoc_install_jpg/desoc_install13.webp';
const desocInstall14 = '/images/events/desoc_install_jpg/desoc_install14.webp';
const desocInstall15 = '/images/events/desoc_install_jpg/desoc_install15.webp';
const desocInstall16 = '/images/events/desoc_install_jpg/desoc_install16.webp';

const feli1 = '/images/events/felicitation/feli1.webp';
const feli2 = '/images/events/felicitation/feli2.webp';
const feli3 = '/images/events/felicitation/deli3.webp';
const feli4 = '/images/events/felicitation/feli4.webp';
const feli5 = '/images/events/felicitation/feli5.webp';
const feli6 = '/images/events/felicitation/feli6.webp';
const feli7 = '/images/events/felicitation/feli7.webp';
const feli8 = '/images/events/felicitation/feli8.webp';
const feli10 = '/images/events/felicitation/feli10.webp';
const feli11 = '/images/events/felicitation/feli11.webp';
const feli12 = '/images/events/felicitation/feli12.webp';
const feli13 = '/images/events/felicitation/feli13.webp';
const feli14 = '/images/events/felicitation/feli14.webp';
const feli15 = '/images/events/felicitation/feli15.webp';
const feli16 = '/images/events/felicitation/feli16.webp';
const feli17 = '/images/events/felicitation/feli17.webp';
const feli18 = '/images/events/felicitation/feli18.webp';
const feli19 = '/images/events/felicitation/feli19.webp';
const feli20 = '/images/events/felicitation/feli20.webp';
const feli21 = '/images/events/felicitation/feli21.webp';
const feli22 = '/images/events/felicitation/feli22.webp';
const feli23 = '/images/events/felicitation/feli23.webp';
const feli26 = '/images/events/felicitation/feli26.webp';
const feli27 = '/images/events/felicitation/feli27.webp';
const feli28 = '/images/events/felicitation/feli28.webp';
const feli29 = '/images/events/felicitation/feli29.webp';
const feli30 = '/images/events/felicitation/feli30.webp';
const feli31 = '/images/events/felicitation/feli31.webp';
const feli32 = '/images/events/felicitation/feli32.webp';
const feli33 = '/images/events/felicitation/feli33.webp';
const feli34 = '/images/events/felicitation/feli34.webp';
const feli35 = '/images/events/felicitation/feli35.webp';
const feli36 = '/images/events/felicitation/feli36.webp';
const feli37 = '/images/events/felicitation/feli37.webp';
const feli38 = '/images/events/felicitation/feli38.webp';

const eclipse1 = '/images/events/eclipse/eclipse1.webp';
const eclipse2 = '/images/events/eclipse/eclipse2.webp';
const eclipse3 = '/images/events/eclipse/ecllipse3.webp';
const eclipse4 = '/images/events/eclipse/eclipse4.webp';
const eclipse5 = '/images/events/eclipse/eclipse5.webp';
const eclipse6 = '/images/events/eclipse/eclipse6.webp';
const eclipse7 = '/images/events/eclipse/eclipse7.webp';
const eclipse8 = '/images/events/eclipse/eclipse8.webp';
const eclipse9 = '/images/events/eclipse/eclipse9.webp';
const eclipse10 = '/images/events/eclipse/eclipse10.webp';
const eclipse11 = '/images/events/eclipse/eclipse11.webp';
const eclipse12 = '/images/events/eclipse/eclipse12.webp';
const eclipse13 = '/images/events/eclipse/eclipse13.webp';

const uclJpeg = '/images/events/ucl.webp';
const ucl1 = '/images/events/ucl/ucl1.webp';
const ucl2 = '/images/events/ucl/ucl2.webp';
const ucl3 = '/images/events/ucl/ucl3.webp';
const ucl4 = '/images/events/ucl/ucl4.webp';
const ucl5 = '/images/events/ucl/ucl5.webp';

const unleashPng = '/images/events/unleash.webp';
const unleash1 = '/images/events/unleash1.webp';
const unleash2 = '/images/events/unleash2.webp';
const unleash3 = '/images/events/unleash3.webp';
const unleash4 = '/images/events/unleash4.webp';
const unleash5 = '/images/events/unleash5.webp';

const game1 = '/images/events/gda/game1.webp';
const game2 = '/images/events/gda/game2.webp';
const game3 = '/images/events/gda/game3.webp';
const game4 = '/images/events/gda/game4.webp';
const game5 = '/images/events/gda/game5.webp';
const game6 = '/images/events/gda/game6.webp';

const bidnbuild1 = '/images/events/genesis/bidnbuild1.webp';
const bidnbuild2 = '/images/events/genesis/bidnbuild2.webp';
const bidnbuild3 = '/images/events/genesis/bidnbuild3.webp';
const bidnbuild4 = '/images/events/genesis/bidnbuild4.webp';
const bidnbuild5 = '/images/events/genesis/bidnbuild5.webp';
const bidnbuild6 = '/images/events/genesis/bidnbuild6.webp';

const escape1 = '/images/events/genesis/escape1.webp';
const escape2 = '/images/events/genesis/escape2.webp';
const escape3 = '/images/events/genesis/escape3.webp';
const escape4 = '/images/events/genesis/escape4.webp';
const escape5 = '/images/events/genesis/escape5.webp';
const escape6 = '/images/events/genesis/escape6.webp';

const sharkverse1 = '/images/events/genesis/sharkverse1.webp';
const sharkverse2 = '/images/events/genesis/sharkverse2.webp';
const sharkverse3 = '/images/events/genesis/sharkverse3.webp';
const sharkverse4 = '/images/events/genesis/sharkverse4.webp';
const sharkverse5 = '/images/events/genesis/sharkverse5.webp';
const sharkverse6 = '/images/events/genesis/sharkverse6.webp';

const cybersabhaImg = '/images/events/cybersabha.webp';

export const pastEvents: PastEvent[] = [
  {
    id: 'cybersabha-2',
    title: 'CyberSabha 2.0',
    date: '7 October 2026',
    time: '8:00 AM - 5:00 PM',
    venue: 'JVN Hall, 4th Floor, CSD Department',
    shortDescription:
      'A dynamic MUN-style cybersecurity debate exploring digital governance, cyber policy, and international tech diplomacy.',
    description:
      'CyberSabha 2.0 was a Model United Nations-style cybersecurity debate giving students the opportunity to step into the roles of major technology companies and policy institutions. Delegations presented organization perspectives, engaged in structured debate, negotiated with peers, and drafted resolutions for contemporary digital challenges.',
    coverImage: cybersabhaImg,
    gallery: [
      cybersabhaImg,
    ],
  },
  {
    id: 'sharkverse-2026',
    title: 'Sharkverse - Genesis 2026',
    date: '28 March 2026',
    time: '10:00 AM - 3:00 PM',
    shortDescription:
      'Simulated startup pitch arena where innovation meets strategy and investor-style decision making.',
    description:
      'Sharkverse is a one of the event under the Genesis 2026 Departmental Fest. where participants present innovative business ideas to a panel of judges acting as "Sharks". Each team pitches their startup concept and attempts to secure virtual investment by convincing the judges about the viability, scalability, and impact of their idea. The event simulates real-world startup pitching, negotiation, and investor decision-making while encouraging entrepreneurship, innovation, and persuasive communication skills.',
    coverImage: sharkverse1,
    gallery: [
      sharkverse1,
      sharkverse2,
      sharkverse3,
      sharkverse4,
      sharkverse5,
      sharkverse6,
    ],
  },
  {
    id: 'escape-2026',
    title: 'Esacpe The Matrix - Genesis 2026',
    date: '27 March 2026',
    time: '10:00 AM - 3:00 PM',
    shortDescription:
      'A simulation-style mission where participants play as trapped programs and complete linked challenges to escape the Matrix.',
    description:
      'Escape The Matrix is a one of the event under the Genesis 2026 Departmental Fest. Where Participants are programs trapped inside the Matrix and must solve 4 challenges to escape the simulation.Each round reveals the next location through riddles, requiring teams to decode clues quickly and coordinate their moves. The event concludes when a team returns with proof of completion after clearing every checkpoint and unlocking the final prize.',
    coverImage: escape1,
    gallery: [
      escape1,
      escape2,
      escape3,
      escape4,
      escape5,
      escape6,
    ],
  },
  {
    id: 'bidnbuild-2026',
    title: 'Bid & Build - Genesis 2026',
    date: '28 March 2026',
    time: '10:00 AM - 3:00 PM',
    shortDescription:
      'A strategy-driven creative arena where teams manage coins, compete in auctions, and convert constrained assets into standout design outcomes.',
    description:
      'Bid & Build is a one of the event under the Genesis 2026 Departmental Fest. Where Partcipants plays in a team and design impactful designs by spend coins wisely in auctions, negotiate smart trades in the Black Market, and execute a coherent design within fixed time.',
    coverImage: bidnbuild1,
    gallery: [
      bidnbuild1,
      bidnbuild2,
      bidnbuild3,
      bidnbuild4,
      bidnbuild5,
      bidnbuild6,
    ],
  },
  {
    id: 'installation-ceremony-2025',
    title: 'DESOC Installation Ceremony',
    date: '29 September 2025',
    shortDescription:
      'Official handover ceremony for the newly elected DESOC committee, celebrating leadership and continuity.',
    description:
      'The DESOC Installation Ceremony marked the official handover of responsibilities to the newly elected committee of the Design Society. The ceremony included felicitation of dignitaries, alumni speeches, and the installation of the new committee members. The event celebrated leadership, tradition, and the continuation of DESOC\'s vision for student-driven innovation.',
    coverImage: desocInstall1,
    gallery: [
      desocInstall1,
      desocInstall2,
      desocInstall3,
      desocInstall8,
      desocInstall9,
      desocInstall10,
      desocInstall11,
      desocInstall12,
      desocInstall13,
      desocInstall14,
      desocInstall15,
      desocInstall16,
    ],
  },
  {
    id: 'cybersabha-2025',
    title: 'CyberSabha 2025',
    date: '29 September 2025',
    time: '9:00 AM - 5:00 PM',
    participants: '80',
    shortDescription:
      'MUN-style cybersecurity debate where teams represented global tech organizations and drafted policy resolutions.',
    description:
      'CyberSabha 2025 was a Model United Nations-style debate focused on cybersecurity and digital governance. Participants represented major organizations such as Google, Microsoft, Apple, and Meta while debating cyber policy issues, drafting resolutions, and participating in moderated and unmoderated caucuses.',
    coverImage: desocInstall7,
    gallery: [
      desocInstall7,
      desocInstall4,
      desocInstall5,
      desocInstall6,
    ],
  },
  {
    id: 'felicitation-ceremony-2026',
    title: 'CSD Felicitation Ceremony',
    date: '24 January 2026',
    shortDescription:
      'Recognition event honoring student achievements, with the official launch of the DESOC website.',
    description:
      'The felicitation ceremony recognized students for achievements in hackathons, coding competitions, NPTEL certifications, and other technical activities. A major highlight of the event was the official launch of the DESOC website.',
    coverImage: feli1,
    gallery: [
      feli1,
      feli2,
      feli3,
      feli4,
      feli5,
      feli6,
      feli7,
      feli8,
      feli10,
      feli11,
      feli12,
      feli13,
      feli14,
      feli15,
      feli16,
      feli17,
      feli18,
      feli19,
      feli20,
      feli21,
      feli22,
      feli23,
      feli26,
      feli27,
      feli28,
      feli29,
      feli30,
      feli31,
      feli32,
      feli33,
      feli34,
      feli35,
      feli36,
      feli37,
      feli38,
    ],
  },
  {
    id: 'eclipse-game-pitch-arena-2026',
    title: 'Eclipse - Game Pitch Arena 2026',
    date: '31 January 2026',
    time: '9:30 AM - 3:00 PM',
    participants: '39',
    shortDescription:
      'Two-round game pitch competition where students presented concepts to an expert panel.',
    description:
      'ECLIPSE was a two-round game pitch competition where students presented innovative game concepts to an expert panel. The event encouraged creativity and technical thinking in game development, and five teams received internship opportunities.',
    coverImage: eclipse1,
    gallery: [
      eclipse1,
      eclipse2,
      eclipse3,
      eclipse4,
      eclipse5,
      eclipse6,
      eclipse7,
      eclipse8,
      eclipse9,
      eclipse10,
      eclipse11,
      eclipse12,
      eclipse13,
    ],
  },
  {
    id: 'ultimate-coding-league-week-0',
    title: 'Ultimate Coding League',
    date: '13 January 2026',
    participants: '39',
    platform: 'HackerRank',
    shortDescription:
      'Programming fundamentals sprint with algorithmic challenges and optimization-focused problem solving.',
    description:
      'Week 0 of the Ultimate Coding League focused on improving programming fundamentals through algorithmic challenges such as array manipulation, sliding window techniques, and optimization strategies.',
    coverImage: uclJpeg,
    gallery: [
      uclJpeg,
      ucl1,
      ucl2,
      ucl3,
      ucl4,
      ucl5,
    ],
  },
  {
    id: 'unleash-2-website-development-seminar',
    title: 'UNLEASH 2.0 - Website Development Seminar',
    shortDescription:
      'Hands-on seminar covering the full website lifecycle from concept and UI design to deployment using AI tools.',
    description:
      'UNLEASH 2.0 was a hands-on seminar where students built a complete website from concept to deployment using AI tools. The session covered UI/UX design, frontend development, backend integration, and cloud deployment.',
    coverImage: unleashPng,
    gallery: [
      unleashPng,
      unleash1,
      unleash2,
      unleash3,
      unleash4,
      unleash5,
    ],
  },
  {
    id: 'game-development-orientation-session',
    title: 'Game Development Orientation Session',
    shortDescription:
      'Orientation for a 12-week game development journey with Unity, storytelling, and project building.',
    description:
      'This orientation introduced students to a 12-week game development program focusing on design thinking, Unity programming, storytelling, and project building.',
    coverImage: game5,
    gallery: [
      game5,
      game1,
      game2,
      game3,
      game4,
      game6,
    ],
  },
];

export const getPastEventById = (id: string): PastEvent | undefined =>
  pastEvents.find((event) => event.id === id);

export default pastEvents;
