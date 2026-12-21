import type { YearCommittee } from '@/types/committee';

// Faculty & Leadership Images
const bhiseMamImg = '/images/committee/2026-27/faculty&leadership/bhise-mam.webp';
const mrunaliMam2026Img = '/images/committee/2026-27/faculty&leadership/mrunali-pawar.webp';

// Core / Leadership Images
const ishaniImg = '/images/committee/2026-27/core/ishani-murkewar.webp';
const yashImg = '/images/committee/2026-27/core/yash-kedari.webp';
const shravaniBhagwatImg = '/images/committee/2026-27/core/shravani-bhagwat.webp';
const drishtiImg = '/images/committee/2026-27/core/drishti-lad.webp';
const sahilImg = '/images/committee/2026-27/event-management/sahil-batheja.webp';
const shubhamImg = '/images/committee/2026-27/technical/shubham-chaudhari.webp';
const swaradaImg = '/images/committee/2026-27/design/swarada-joshi.webp';
const siddharthImg = '/images/committee/2026-27/core/siddharth-wade.webp';
const aryaImg = '/images/committee/2026-27/core/arya-lande.webp';

// Event Management Images
const abhilashImg = '/images/committee/2026-27/event-management/abhilash-chandwadkar.webp';
const varadImg = '/images/committee/2026-27/event-management/varad-pawar.webp';
const anujImg = '/images/committee/2026-27/event-management/anuj-joshi.webp';
const anushkaImg = '/images/committee/2026-27/event-management/anushka-gawali.webp';
const arvindImg = '/images/committee/2026-27/event-management/arvind-jagdhane.webp';
const krushnaliImg = '/images/committee/2026-27/event-management/krushnali-bhandare.webp';
const jayeshImg = '/images/committee/2026-27/event-management/jayesh-patil.webp';
const krushnaTaleleImg = '/images/committee/2026-27/event-management/krushna-talele.webp';

// Technical Team Images
const bhushanImg = '/images/committee/2026-27/technical/bhushan-baskar.webp';
const abhinandanImg = '/images/committee/2026-27/technical/abhinandan-salunke.webp';
const achalImg = '/images/committee/2026-27/technical/achal-raut.webp';
const sarthakImg = '/images/committee/2026-27/technical/sarthak-barhate.webp';

// Design Team Images
const harshvardhanImg = '/images/committee/2026-27/design/harshvardhan-joshi.webp';
const shrutikaImg = '/images/committee/2026-27/design/shrutika-patil.webp';
const samikshaImg = '/images/committee/2026-27/design/samiksha-pawar.webp';
const shravaniMahajanImg = '/images/committee/2026-27/design/shravani-mahajan.webp';
const samyakImg = '/images/committee/2026-27/design/samyak-jain.webp';

// Editorial Team Images
const shravaniBarhanpurkarImg = '/images/committee/2026-27/editorial/shravani-barhanpurkar.webp';
const harshadGhigeImg = '/images/committee/2026-27/editorial/harshad-ghige.webp';
const aditiJainImg = '/images/committee/2026-27/editorial/aditi-jain.webp';

// T&P Team Images
const piyushImg = '/images/committee/2026-27/t&p/piyush-shendge.webp';
const zaweriyaImg = '/images/committee/2026-27/t&p/zaweriya-khan.webp';
const harshalImg = '/images/committee/2026-27/t&p/harshal-zolekar.webp';

// GDA Team Images
const anshulImg = '/images/committee/2026-27/gda/anshul-nandanwar.webp';
const narendraImg = '/images/committee/2026-27/gda/narendra-dambale.webp';
const omkarImg = '/images/committee/2026-27/gda/omkar-chavan.webp';

export const committee2026_27: YearCommittee = {
  year: '2026-27',
  label: '2026–27',
  status: 'revealed',
  teams: [
    {
      id: 'faculty',
      title: 'Faculty & Leadership',
      members: [
        { id: 'yd-bhise', name: 'Dr. Prof. Y. D. Bhise', role: 'Department Coordinator', image: bhiseMamImg },
        { id: 'mrunali-pawar', name: 'Prof. Mrunali Pawar', role: 'Faculty Coordinator', image: mrunaliMam2026Img },
      ],
    },
    {
      id: 'core',
      title: 'Core Committee',
      members: [
        { id: 'ishani-mukewar', name: 'Ishani Murkewar', role: 'President', image: ishaniImg },
        { id: 'yash-kedari', name: 'Yash Kedari', role: 'Vice President', image: yashImg },
        { id: 'shravani-bhagwat', name: 'Shravani Bhagwat', role: 'Secretary', image: shravaniBhagwatImg },
        { id: 'drishti-lad', name: 'Drishti Lad', role: 'Joint Secretary', image: drishtiImg },
        { id: 'sahil-batheja', name: 'Sahil Batheja', role: 'Event Head', image: sahilImg },
        { id: 'shubham-chaudhari', name: 'Shubham Chaudhari', role: 'Technical Head', image: shubhamImg },
        { id: 'swarada-joshi', name: 'Swarada Joshi', role: 'Design Head', image: swaradaImg },
        { id: 'siddharth-wade', name: 'Siddharth Wade', role: 'Treasurer', image: siddharthImg },
        { id: 'arya-lande', name: 'Arya Lande', role: 'Co-Treasurer', image: aryaImg },
      ],
    },
    {
      id: 'event-management',
      title: 'Event Management Team',
      members: [
        { id: 'abhilash-chandwankar', name: 'Abhilash Chandwankar', role: 'Event Co-Head', image: abhilashImg },
        { id: 'varad-pawar', name: 'Varad Pawar', role: 'Event Operations', image: varadImg },
        { id: 'anuj-joshi', name: 'Anuj Joshi', role: 'Event Operations', image: anujImg },
        { id: 'anushka-gawali', name: 'Anushka Gawali', role: 'Event Operations', image: anushkaImg },
        { id: 'arvind-jagdhane', name: 'Arvind Jagdhane', role: 'Event Operations', image: arvindImg },
        { id: 'krushnali-bhandare', name: 'Krushnali Bhandare', role: 'Event Operations', image: krushnaliImg },
        { id: 'jayesh-patil', name: 'Jayesh Patil', role: 'Event Operations', image: jayeshImg },
        { id: 'krushna-talele', name: 'Krushna Talele', role: 'Event Operations', image: krushnaTaleleImg },
      ],
    },
    {
      id: 'technical',
      title: 'Technical Team',
      members: [
        { id: 'bhushan-baskar', name: 'Bhushan Baskar', role: 'Technical Co-Head', image: bhushanImg },
        { id: 'abhinandan-salunke', name: 'Abhinandan Salunke', role: 'Technical Team', image: abhinandanImg ,linkedin: 'https://www.linkedin.com/in/abhinandan-salunke-30058725b/' },
        { id: 'achal-raut', name: 'Achal Raut', role: 'Technical Team', image: achalImg },
        { id: 'sarthak-barhate', name: 'Sarthak Barhate', role: 'Technical Team', image: sarthakImg },
      ],
    },
    {
      id: 'design',
      title: 'Design Team',
      members: [
        { id: 'harshvardhan-joshi', name: 'Harshvardhan Joshi', role: 'Design Co-Head', image: harshvardhanImg },
        { id: 'shrutika-patil', name: 'Shrutika Patil', role: 'Design Team', image: shrutikaImg },
        { id: 'samiksha-pawar', name: 'Samiksha Pawar', role: 'Design Team', image: samikshaImg },
        { id: 'shravani-mahajan', name: 'Shravani Mahajan', role: 'Design Team', image: shravaniMahajanImg },
        { id: 'samyak-jain', name: 'Samyak Jain', role: 'Design Team', image: samyakImg },
      ],
    },
    {
      id: 'editorial',
      title: 'Editorial Team',
      members: [
        { id: 'shravani-barhanpurkar', name: 'Shravani Barhanpurkar', role: 'Editorial Team', image: shravaniBarhanpurkarImg },
        { id: 'harshad-ghige', name: 'Harshad Ghige', role: 'Editorial Team', image: harshadGhigeImg },
        { id: 'aditi-jain', name: 'Aditi Jain', role: 'Editorial Team', image: aditiJainImg },
      ],
    },
    {
      id: 'tp',
      title: 'T&P Team',
      members: [
        { id: 'piyush-shendge', name: 'Piyush Shendge', role: 'T&P Head', image: piyushImg },
        { id: 'zaweriya-khan', name: 'Zaweriya Khan', role: 'T&P Head', image: zaweriyaImg },
        { id: 'harshal-zolekar', name: 'Harshal Zolekar', role: 'T&P Co-Head', image: harshalImg },
      ],
    },
    {
      id: 'gda',
      title: 'GDA Team',
      members: [
        { id: 'anshul-nandanwar', name: 'Anshul Nandanwar', role: 'GDA Head', image: anshulImg },
        { id: 'narendra-dambale', name: 'Narendra Dambale', role: 'GDA Team', image: narendraImg },
        { id: 'omkar-chavan', name: 'Omkar Chavan', role: 'GDA Team', image: omkarImg },
      ],
    },
  ],
};
