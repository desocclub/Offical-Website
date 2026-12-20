import type { YearCommittee } from '@/types/committee';

const mrunaliMam = '/images/committee/2026-27/faculty&leadership/mrunali-pawar.webp';
const bhiseMam = '/images/committee/2026-27/faculty&leadership/bhise-mam.webp';
const adityaImg = '/images/committee/2025-26/core/aditya-ahirrao.webp';
const ayushiImg = '/images/committee/2025-26/core/ayushi-deore.webp';
const vedantImg = '/images/committee/2025-26/core/vedant-sonawane.webp';
const ishaniImg = '/images/committee/2025-26/core/ishani-mukewar.webp';
const jeetImg = '/images/committee/2025-26/core/jeet-patil.webp';
const monishImg = '/images/committee/2025-26/core/monish-patil.webp';
const sanskrutiImg = '/images/committee/2025-26/core/sanskruti-gite.webp';
const pranitaImg = '/images/committee/2025-26/core/pranita-patil.webp';

const shrimantImg = '/images/committee/2025-26/technical/shrimant-marathe.webp';
const omcImg = '/images/committee/2025-26/technical/om-chaudhari.webp';
const piyushImg = '/images/committee/2025-26/technical/piyush-shendge.webp';
const rajanImg = '/images/committee/2025-26/technical/rajan-udapure.webp';

const dishaImg = '/images/committee/2025-26/editorial/disha-kapse.webp';
const madhuraImg = '/images/committee/2025-26/editorial/madhura-katti.webp';
const zaweriyaImg = '/images/committee/2025-26/editorial/zaweriya-khan.webp';

const atharvaImg = '/images/committee/2025-26/events/atharva-kulkarni.webp';
const omImg = '/images/committee/2025-26/events/om-patil.webp';
const kshitijaImg = '/images/committee/2025-26/events/kshitija-daware.webp';
const nehaImg = '/images/committee/2025-26/events/neha-bhamare.webp';
const parthImg = '/images/committee/2025-26/events/parth-waje.webp';
const sahilImg = '/images/committee/2025-26/events/sahil-batheja.webp';

const riyaImg = '/images/committee/2025-26/creative/riya-sequeira.webp';
const swaradaImg = '/images/committee/2025-26/creative/swarada-joshi.webp';
const shravaniImg = '/images/committee/2025-26/creative/shravani-bhagwat.webp';
const prashantImg = '/images/committee/2025-26/creative/prashant-deokar.webp';
const siddharthImg = '/images/committee/2025-26/creative/siddharth-wade.webp';

export const committee2025_26: YearCommittee = {
  year: '2025-26',
  label: '2025–26',
  status: 'revealed',
  teams: [
   {
  id: 'faculty',
  title: 'Faculty & Leadership',
  members: [
    {
      id: 'yd-bhise',
      name: 'Dr. Prof. Y. D. Bhise',
      role: 'Departmental Coordinator',
      image: bhiseMam,
    },
    {
      id: 'mrunali-pawar',
      name: 'Prof. Mrunali Pawar',
      role: 'Faculty Coordinator',
      image: mrunaliMam,
    },
  ],
},
    {
      id: 'core',
      title: 'Core Committee',
      members: [
        { id: 'aditya-ahirrao', name: 'Aditya Ahirrao', role: 'President', image: adityaImg },
        { id: 'ayushi-deore', name: 'Ayushi Deore', role: 'Vice President', image: ayushiImg },
        { id: 'vedant-sonawane', name: 'Vedant Sonawane', role: 'Event Operations Head', image: vedantImg },
        { id: 'ishani-mukewar', name: 'Ishani Murkewar', role: 'Secretary', image: ishaniImg },
        { id: 'jeet-patil', name: 'Jeet Patil', role: 'Technical Head', image: jeetImg },
        { id: 'monish-patil', name: 'Monish Patil', role: 'Creative Head', image: monishImg },
        { id: 'sanskruti-gite', name: 'Sanskruti Gite', role: 'Treasurer', image: sanskrutiImg },
        { id: 'pranita-patil', name: 'Pranita Patil', role: 'Co-Treasurer', image: pranitaImg },
      ],
    },
    {
      id: 'technical',
      title: 'Technical Team',
      members: [
        { id: 'shrimant-marathe', name: 'Shrimant Marathe', role: 'Technical Team', image: shrimantImg },
        { id: 'om-chaudhari', name: 'Om Chaudhari', role: 'Technical Team', image: omcImg },
        { id: 'piyush-shendge', name: 'Piyush Shendge', role: 'Technical Team', image: piyushImg },
        { id: 'rajan-udapure', name: 'Rajan Udapure', role: 'Technical Team', image: rajanImg },
      ],
    },
    {
      id: 'editorial',
      title: 'Editorial Team',
      members: [
        { id: 'disha-kapse', name: 'Disha Kapse', role: 'Editorial Team', image: dishaImg },
        { id: 'madhura-katti', name: 'Madhura Katti', role: 'Editorial Team', image: madhuraImg },
        { id: 'zaweriya-khan', name: 'Zaweriya Khan', role: 'Editorial Team', image: zaweriyaImg },
      ],
    },
    {
      id: 'events',
      title: 'Event Operations Team',
      members: [
        { id: 'atharva-kulkarni', name: 'Atharva Kulkarni', role: 'Event Operations', image: atharvaImg },
        { id: 'om-patil', name: 'Om Patil', role: 'Event Operations', image: omImg },
        { id: 'kshitija-daware', name: 'Kshitija Daware', role: 'Event Operations', image: kshitijaImg },
        { id: 'neha-bhamare', name: 'Neha Bhamare', role: 'Event Operations', image: nehaImg },
        { id: 'parth-waje', name: 'Parth Waje', role: 'Event Operations', image: parthImg },
        { id: 'sahil-batheja', name: 'Sahil Batheja', role: 'Event Operations', image: sahilImg },
      ],
    },
    {
      id: 'creative',
      title: 'Creative Team',
      members: [
        { id: 'riya-sequeira', name: 'Riya Sequeira', role: 'Creative Team', image: riyaImg },
        { id: 'swarada-joshi', name: 'Swarada Joshi', role: 'Creative Team', image: swaradaImg },
        { id: 'shravani-bhagwat', name: 'Shravani Bhagwat', role: 'Creative Team', image: shravaniImg },
        { id: 'prashant-deokar', name: 'Prashant Deokar', role: 'Creative Team', image: prashantImg },
        { id: 'siddharth-wade', name: 'Siddharth Wade', role: 'Creative Team', image: siddharthImg },
      ],
    },
  ],
};
