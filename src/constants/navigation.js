import { siteConfig } from '@/config/site';
import { ROUTES } from './routes';

/**
 * External official CII GreenCo portals preserved from the existing website.
 */
export const EXTERNAL_PORTALS = {
  PORTAL_LOGIN: 'https://green-co.cubegtp.com',
  ELEARNING: 'https://ciielearn.in/',
  ENV_AWARD: 'https://envaward.greenco.in/ciienv/envaward.php',
  CII_HOME: 'https://www.cii.in/',
  GREENCO_HOME: 'https://greenco.in/',
  GREENCO_SUMMIT: 'https://greenco.in/grncosummit/',
  IGCL: 'https://greenco.in/indexigclv3.php',
  WASTE_SUMMIT: 'https://greenco.in/wasteindex.php',
  RATED_COMPANIES_LIVE: 'https://greenco.in/ratedcomp.php',
  RSPCB_PROGRAM: 'https://greenco.in/rspcbgreenco.php',
  KSPCB_MOU: 'https://greenco.in/moukspcb.php',
};

/**
 * Flat footer navigation links covering all main corporate pages.
 */
export const FOOTER_NAV_ITEMS = [
  { label: 'Our Roots', path: ROUTES.ABOUT },
  { label: 'GreenCo Rating', path: ROUTES.RATING },
  { label: 'Solutions & Services', path: ROUTES.SOLUTIONS },
  { label: 'Rated Companies', path: ROUTES.COMPANIES },
  { label: 'Initiatives', path: ROUTES.INITIATIVES },
  { label: 'Knowledge Centre', path: ROUTES.RESOURCES },
  { label: 'Events', path: ROUTES.EVENTS },
  { label: 'Contact Desk', path: ROUTES.CONTACT },
];

/**
 * Single-row primary navigation with full-width section-wise mega-menus
 * (left section rail + multi-column links + right featured highlight card).
 */
export const PRIMARY_NAV_ITEMS = [
  {
    label: 'Our Roots',
    path: ROUTES.ABOUT,
    description:
      'Confederation of Indian Industry (CII) & CII-Godrej Green Business Centre ecosystem, impact, and leadership.',
    featured: {
      badge: 'National Footprint',
      title: '1,200+ Certified Plants Across 25+ Sectors',
      subtitle: 'Explore verified environmental savings and rated companies.',
      image: '/images/hero-sustainable-facility.jpg',
      path: ROUTES.IMPACT,
    },
    sections: [
      {
        title: 'Organization',
        description: 'Governance, leadership, and CII-Godrej GBC institutional roots.',
        items: [
          { label: 'About CII & GreenCo', path: ROUTES.ABOUT },
          { label: 'Careers & GreenCo Team', path: `${ROUTES.ABOUT}#careers` },
          { label: 'CII Official Portal', href: EXTERNAL_PORTALS.CII_HOME, external: true },
        ],
      },
      {
        title: 'Impact & Directory',
        description: 'Measured carbon, energy, and water outcomes across Indian industry.',
        items: [
          { label: 'Industry Impact Dashboard', path: ROUTES.IMPACT },
          { label: 'Rated Companies Directory', path: ROUTES.COMPANIES },
          { label: 'State SPCB Impact', path: `${ROUTES.IMPACT}#state-programs` },
        ],
      },
      {
        title: 'Connect',
        description: 'Reach our regional counsellors and sector specialists.',
        items: [{ label: 'Contact the GreenCo Team', path: ROUTES.CONTACT }],
      },
    ],
  },
  {
    label: 'Our Routine',
    path: ROUTES.RATING,
    description:
      'Life-cycle environmental rating framework, advisory services, and national industrial initiatives.',
    featured: {
      badge: 'Flagship Framework',
      title: 'GreenCo Rating System v3',
      subtitle: '10 holistic parameters guiding manufacturing & service excellence.',
      image: '/images/hero-sustainable-facility.jpg',
      path: ROUTES.RATING,
    },
    sections: [
      {
        title: 'GreenCo Rating',
        description: 'Life-cycle evaluation, certification tiers, and state MoU programs.',
        items: [
          { label: 'Framework & 10 Parameters', path: ROUTES.RATING },
          { label: 'Certification Process', path: `${ROUTES.RATING}#process` },
          { label: 'Benefits & Scorecard', path: `${ROUTES.RATING}#scorecard` },
          { label: 'FAQs', path: `${ROUTES.RATING}#faqs` },
          { label: 'State Programs (RSPCB / KSPCB)', path: `${ROUTES.RATING}#programs` },
        ],
      },
      {
        title: 'Solutions & Services',
        description: 'Technical advisory, specialized certifications, and capacity building.',
        items: [
          { label: 'Advisory & Technical Services', path: ROUTES.SOLUTIONS },
          { label: 'Specialized Certifications', path: `${ROUTES.SOLUTIONS}#certifications` },
          { label: 'Training & Implementation', path: `${ROUTES.SOLUTIONS}#training` },
          {
            label: 'Request a Consultation',
            path: `${ROUTES.CONTACT}?service=Green+Strategy+and+Roadmap`,
          },
        ],
      },
      {
        title: 'Initiatives',
        description: 'Sectoral forums, MSME clusters, and regulatory partnerships.',
        items: [
          { label: 'GreenCo Forums', path: `${ROUTES.INITIATIVES}#forums` },
          { label: 'MSME Adoption Snapshot', path: `${ROUTES.INITIATIVES}#msme` },
          { label: 'State Partnerships', path: `${ROUTES.INITIATIVES}#partnerships` },
        ],
      },
    ],
  },
  {
    label: 'Knowledge & Events',
    path: ROUTES.RESOURCES,
    description:
      'Reference guides, annual publications, case studies, facilitators, and national sustainability events.',
    featured: {
      badge: 'Annual Gathering',
      title: 'CII GreenCo Summit & 2026 Calendar',
      subtitle: 'Join industry leaders, workshops, and best-practice awards.',
      image: '/images/hero-sustainable-facility.jpg',
      path: ROUTES.EVENTS,
    },
    sections: [
      {
        title: 'Knowledge Centre',
        description: 'Technical manuals, sector case studies, and accredited facilitators.',
        items: [
          { label: 'Reference Guides (v3)', path: ROUTES.RESOURCES },
          { label: 'Publications & Annual Reports', path: `${ROUTES.RESOURCES}#publications` },
          { label: 'GreenCo Case Studies', path: `${ROUTES.RESOURCES}#case-studies` },
          { label: 'GreenCo Facilitators', path: `${ROUTES.RESOURCES}#facilitators` },
          { label: 'GreenCo Videos & Media', path: `${ROUTES.RESOURCES}#videos` },
          { label: 'GreenCo E-Learning', href: EXTERNAL_PORTALS.ELEARNING, external: true },
        ],
      },
      {
        title: 'Events & Summits',
        description: 'National summits, sustainability leagues, and best-practice awards.',
        items: [
          { label: '2026 Events Calendar', path: ROUTES.EVENTS },
          { label: 'CII GreenCo Summit', href: EXTERNAL_PORTALS.GREENCO_SUMMIT, external: true },
          { label: 'Indian Green Champions League', href: EXTERNAL_PORTALS.IGCL, external: true },
          {
            label: 'Environmental Best Practices Award',
            href: EXTERNAL_PORTALS.ENV_AWARD,
            external: true,
          },
          { label: 'Waste Management Summit', href: EXTERNAL_PORTALS.WASTE_SUMMIT, external: true },
        ],
      },
    ],
  },
  {
    label: 'Contact Desk',
    path: ROUTES.CONTACT,
    contacts: siteConfig.contacts,
  },
];
