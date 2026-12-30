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
    path: ROUTES.ABOUT,
    layout: 'featured',
    featured: {
      title: 'Council overview & purpose',
      description: 'Make India one of the Global Leaders in Green Businesses.',
      path: `${ROUTES.ABOUT}#cii-overview`,
    },
    items: [
      {
        label: 'Vision, mission & journey',
        description: 'Building environmental performance benchmarks across Indian industry since 2011.',
        path: `${ROUTES.ABOUT}#gbc-mission`,
      },
      {
        label: 'Leadership & governance',
        description: 'GreenCo Council leadership, regional counsellors, and career opportunities.',
        path: `${ROUTES.ABOUT}#careers`,
      },
      {
        label: 'CII Green Business Centre',
        description: 'CII-Sohrabji Godrej Green Business Centre institutional roots and mandate.',
        path: `${ROUTES.ABOUT}#gbc-mission`,
      },
    ],
  },
  {
    label: 'GreenCo Rating',
    path: ROUTES.RATING,
    layout: 'grid',
    items: [
      {
        label: 'Framework & criteria',
        description: '1,000-point life-cycle evaluation across 10 holistic environmental parameters.',
        path: `${ROUTES.RATING}#framework`,
      },
      {
        label: 'Rating levels & benefits',
        description: 'Bronze to Platinum+ certification tiers, resource savings, and scorecard gains.',
        path: `${ROUTES.RATING}#scorecard`,
      },
      {
        label: 'Process, eligibility & FAQs',
        description: 'Step-by-step registration, site assessment, validity, and common questions.',
        path: `${ROUTES.RATING}#process`,
      },
      {
        label: 'GreenCo Lite',
        description: 'Streamlined rating pathway and state SPCB partnerships for emerging units.',
        path: `${ROUTES.RATING}#programs`,
      },
      {
        label: 'Apply / register',
        description: 'Submit your facility registration or connect with the GreenCo assessment desk.',
        path: `${ROUTES.CONTACT}?service=GreenCo+Rating+Application`,
      },
    ],
  },
  {
    label: 'Solutions & Services',
    path: ROUTES.SOLUTIONS,
    layout: 'grid',
    items: [
      {
        label: 'Sustainability strategy',
        description: 'Tailored green roadmaps and organizational decarbonization planning.',
        path: `${ROUTES.SOLUTIONS}#advisory`,
      },
      {
        label: 'Net zero & decarbonisation',
        description: 'Net Zero Operational Carbon verification, GHG accounting, and CBAM readiness.',
        path: `${ROUTES.SOLUTIONS}#certifications`,
      },
      {
        label: 'Water, waste & circularity',
        description: 'Zero Waste to Landfill and Water Neutrality facility certifications.',
        path: `${ROUTES.SOLUTIONS}#certifications`,
      },
      {
        label: 'LCA, carbon & supply chain',
        description: 'ISO-aligned Life Cycle Assessment, climate risk, and green procurement.',
        path: `${ROUTES.SOLUTIONS}#advisory`,
      },
      {
        label: 'Training & implementation',
        description: 'Capacity building and accredited GreenCo facilitator implementation support.',
        path: `${ROUTES.SOLUTIONS}#training`,
      },
    ],
  },
  {
    label: 'Impact & Initiatives',
    path: ROUTES.IMPACT,
    layout: 'grid',
    items: [
      {
        label: 'Impact dashboard',
        description: 'Interactive national scorecard of GHG, energy, water, and monetary savings.',
        path: `${ROUTES.IMPACT}#dashboard`,
      },
      {
        label: 'Rated company directory',
        description: 'Searchable registry of 1,000+ GreenCo rated plants across India.',
        path: ROUTES.COMPANIES,
      },
      {
        label: 'Sector-wise impact',
        description: 'Adoption outcomes across manufacturing, railways, PSUs, and SMEs.',
        path: `${ROUTES.IMPACT}#adoption`,
      },
      {
        label: 'Success stories & annual reports',
        description: 'Verified publications and multi-year industrial sustainability reports.',
        path: `${ROUTES.RESOURCES}#publications`,
      },
      {
        label: 'Auto supply chain coalition',
        description: 'Collaborative programmes advancing clean supply chains and state alliances.',
        path: `${ROUTES.INITIATIVES}#partnerships`,
      },
      {
        label: 'Materials circularity',
        description: 'Closed-loop resource recovery and landfill diversion initiatives.',
        path: `${ROUTES.SOLUTIONS}#certifications`,
      },
      {
        label: 'GreenCo Forums',
        description: '12 regional peer-learning forums sharing plant-level conservation practices.',
        path: `${ROUTES.INITIATIVES}#forums`,
      },
      {
        label: 'MSME & sector programmes',
        description: 'Dedicated support helping small and medium enterprises cut resource intensity.',
        path: `${ROUTES.INITIATIVES}#msme`,
      },
    ],
  },
  {
    label: 'Knowledge Centre',
    path: ROUTES.RESOURCES,
    layout: 'featured',
    featured: {
      title: 'Reports & guidelines',
      description: 'GreenCo Rating System v3 reference manuals and technical guides.',
      path: `${ROUTES.RESOURCES}#guides`,
    },
    items: [
      {
        label: 'Case studies & toolkits',
        description: 'Real-world plant transformation studies and implementation toolkits.',
        path: `${ROUTES.RESOURCES}#case-studies`,
      },
      {
        label: 'Blogs and expert articles',
        description: 'Insights from CII certified GreenCo facilitators and sector specialists.',
        path: `${ROUTES.RESOURCES}#facilitators`,
      },
      {
        label: 'Videos & media coverage',
        description: 'Technical video briefings, facility showcases, and press highlights.',
        path: `${ROUTES.RESOURCES}#videos`,
      },
    ],
  },
  {
    label: 'Events & Engagement',
    path: ROUTES.EVENTS,
    layout: 'featured',
    featured: {
      title: 'Summits & awards',
      description: 'CII GreenCo Summit 2026 and Environmental Best Practices Awards.',
      path: `${ROUTES.EVENTS}#calendar`,
    },
    items: [
      {
        label: 'Workshops & webinars',
        description: 'Indian Green Champions League and continuous sustainability workshops.',
        path: `${ROUTES.EVENTS}#programs`,
      },
      {
        label: 'Training calendar',
        description: 'Upcoming facilitator certification courses and plant training schedules.',
        path: `${ROUTES.EVENTS}#programs`,
      },
      {
        label: 'Past event highlights',
        description: 'Recaps from national summits, awards, and waste management conferences.',
        path: `${ROUTES.EVENTS}#calendar`,
      },
    ],
  },
];
