import { ROUTES } from './routes';

/**
 * Portal & internal route targets (disconnected from greenco.in).
 */
export const EXTERNAL_PORTALS = {
  PORTAL_LOGIN: 'https://green-co.cubegtp.com',
  ELEARNING: 'https://ciielearn.in/',
  ENV_AWARD: `${ROUTES.EVENTS}#calendar`,
  CII_HOME: 'https://www.cii.in/',
  GREENCO_HOME: ROUTES.HOME,
  GREENCO_SUMMIT: `${ROUTES.EVENTS}#calendar`,
  IGCL: `${ROUTES.EVENTS}#programs`,
  WASTE_SUMMIT: `${ROUTES.EVENTS}#calendar`,
  RATED_COMPANIES_LIVE: `${ROUTES.COMPANIES}#directory`,
  RSPCB_PROGRAM: `${ROUTES.RATING}#programs`,
  KSPCB_MOU: `${ROUTES.RATING}#programs`,
};

/**
 * Flat footer navigation links covering all main corporate pages.
 */
export const FOOTER_NAV_ITEMS = [
  { label: 'About Us', path: ROUTES.ABOUT },
  { label: 'GreenCo Rating', path: ROUTES.RATING },
  { label: 'Solutions & Services', path: ROUTES.SOLUTIONS },
  { label: 'Impact & Initiatives', path: ROUTES.IMPACT },
  { label: 'Rated Companies', path: ROUTES.COMPANIES },
  { label: 'Knowledge Centre', path: ROUTES.RESOURCES },
  { label: 'Events & Engagement', path: ROUTES.EVENTS },
  { label: 'Contact Us', path: ROUTES.CONTACT },
];

/**
 * Single editable array for the 6 primary navigation dropdown menus and their links.
 * Connected to internal GreenCo routes/sections and official external portals.
 */
export const PRIMARY_NAV_ITEMS = [
  {
    label: 'About Us',
    items: [
      { label: 'Council overview & purpose', path: `${ROUTES.ABOUT}#cii-overview` },
      { label: 'Vision, mission & journey', path: `${ROUTES.ABOUT}#gbc-mission` },
      { label: 'Leadership & governance', path: `${ROUTES.ABOUT}#careers` },
      { label: 'CII Green Business Centre', path: `${ROUTES.ABOUT}#gbc-mission` },
    ],
  },
  {
    label: 'GreenCo Rating',
    items: [
      { label: 'Framework & criteria', path: `${ROUTES.RATING}#framework` },
      { label: 'Rating levels & benefits', path: `${ROUTES.RATING}#scorecard` },
      { label: 'Process, eligibility & FAQs', path: `${ROUTES.RATING}#process` },
      { label: 'GreenCo Lite', path: `${ROUTES.RATING}#programs` },
      { label: 'Apply / register', path: `${ROUTES.CONTACT}?service=GreenCo+Rating+Application` },
    ],
  },
  {
    label: 'Solutions & Services',
    items: [
      { label: 'Sustainability strategy', path: `${ROUTES.SOLUTIONS}#advisory` },
      { label: 'Net zero & decarbonisation', path: `${ROUTES.SOLUTIONS}#certifications` },
      { label: 'Water, waste & circularity', path: `${ROUTES.SOLUTIONS}#certifications` },
      { label: 'LCA, carbon & supply chain', path: `${ROUTES.SOLUTIONS}#advisory` },
      { label: 'Training & implementation', path: `${ROUTES.SOLUTIONS}#training` },
    ],
  },
  {
    label: 'Impact & Initiatives',
    items: [
      { label: 'Impact dashboard', path: `${ROUTES.IMPACT}#dashboard` },
      { label: 'Rated company directory', path: ROUTES.COMPANIES },
      { label: 'Sector-wise impact', path: `${ROUTES.IMPACT}#adoption` },
      { label: 'Success stories & annual reports', path: `${ROUTES.RESOURCES}#publications` },
      { label: 'Auto supply chain coalition', path: `${ROUTES.INITIATIVES}#partnerships` },
      { label: 'Materials circularity', path: `${ROUTES.SOLUTIONS}#certifications` },
      { label: 'GreenCo Forums', path: `${ROUTES.INITIATIVES}#forums` },
      { label: 'MSME & sector programmes', path: `${ROUTES.INITIATIVES}#msme` },
    ],
  },
  {
    label: 'Knowledge Centre',
    items: [
      { label: 'Reports & guidelines', path: `${ROUTES.RESOURCES}#guides` },
      { label: 'Case studies & toolkits', path: `${ROUTES.RESOURCES}#case-studies` },
      { label: 'Blogs and expert articles', path: `${ROUTES.RESOURCES}#facilitators` },
      { label: 'Videos & media coverage', path: `${ROUTES.RESOURCES}#videos` },
    ],
  },
  {
    label: 'Events & Engagement',
    items: [
      { label: 'Summits & awards', path: `${ROUTES.EVENTS}#calendar` },
      { label: 'Workshops & webinars', path: `${ROUTES.EVENTS}#programs` },
      { label: 'Training calendar', path: `${ROUTES.EVENTS}#programs` },
      { label: 'Past event highlights', path: `${ROUTES.EVENTS}#calendar` },
    ],
  },
];
