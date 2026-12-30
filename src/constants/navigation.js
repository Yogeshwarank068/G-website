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
      path: '/explore/council-overview-and-purpose',
    },
    items: [
      {
        label: 'Vision, mission & journey',
        description: 'Building environmental performance benchmarks across Indian industry since 2011.',
        path: '/explore/vision-mission-and-journey',
      },
      {
        label: 'Leadership & governance',
        description: 'GreenCo Council leadership, regional counsellors, and career opportunities.',
        path: '/explore/leadership-and-governance',
      },
      {
        label: 'CII Green Business Centre',
        description: 'CII-Sohrabji Godrej Green Business Centre institutional roots and mandate.',
        path: '/explore/cii-green-business-centre',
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
        path: '/explore/framework-and-criteria',
      },
      {
        label: 'Rating levels & benefits',
        description: 'Bronze to Platinum+ certification tiers, resource savings, and scorecard gains.',
        path: '/explore/rating-levels-and-benefits',
      },
      {
        label: 'Process, eligibility & FAQs',
        description: 'Step-by-step registration, site assessment, validity, and common questions.',
        path: '/explore/process-eligibility-and-faqs',
      },
      {
        label: 'GreenCo Lite',
        description: 'Streamlined rating pathway and state SPCB partnerships for emerging units.',
        path: '/explore/greenco-lite',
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
        path: '/explore/sustainability-strategy',
      },
      {
        label: 'Net zero & decarbonisation',
        description: 'Net Zero Operational Carbon verification, GHG accounting, and CBAM readiness.',
        path: '/explore/net-zero-and-decarbonisation',
      },
      {
        label: 'Water, waste & circularity',
        description: 'Zero Waste to Landfill and Water Neutrality facility certifications.',
        path: '/explore/water-waste-and-circularity',
      },
      {
        label: 'LCA, carbon & supply chain',
        description: 'ISO-aligned Life Cycle Assessment, climate risk, and green procurement.',
        path: '/explore/lca-carbon-and-supply-chain',
      },
      {
        label: 'Training & implementation',
        description: 'Capacity building and accredited GreenCo facilitator implementation support.',
        path: '/explore/training-and-implementation',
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
        path: '/explore/impact-dashboard',
      },
      {
        label: 'Rated company directory',
        description: 'Searchable registry of 1,000+ GreenCo rated plants across India.',
        path: ROUTES.COMPANIES,
      },
      {
        label: 'Sector-wise impact',
        description: 'Adoption outcomes across manufacturing, railways, PSUs, and SMEs.',
        path: '/explore/sector-wise-impact',
      },
      {
        label: 'Success stories & annual reports',
        description: 'Verified publications and multi-year industrial sustainability reports.',
        path: '/explore/success-stories-and-annual-reports',
      },
      {
        label: 'Auto supply chain coalition',
        description: 'Collaborative programmes advancing clean supply chains and state alliances.',
        path: '/explore/auto-supply-chain-coalition',
      },
      {
        label: 'Materials circularity',
        description: 'Closed-loop resource recovery and landfill diversion initiatives.',
        path: '/explore/materials-circularity',
      },
      {
        label: 'GreenCo Forums',
        description: '12 regional peer-learning forums sharing plant-level conservation practices.',
        path: '/explore/greenco-forums',
      },
      {
        label: 'MSME & sector programmes',
        description: 'Dedicated support helping small and medium enterprises cut resource intensity.',
        path: '/explore/msme-and-sector-programmes',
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
      path: '/explore/reports-and-guidelines',
    },
    items: [
      {
        label: 'Case studies & toolkits',
        description: 'Real-world plant transformation studies and implementation toolkits.',
        path: '/explore/case-studies-and-toolkits',
      },
      {
        label: 'Blogs and expert articles',
        description: 'Insights from CII certified GreenCo facilitators and sector specialists.',
        path: '/explore/blogs-and-expert-articles',
      },
      {
        label: 'Videos & media coverage',
        description: 'Technical video briefings, facility showcases, and press highlights.',
        path: '/explore/videos-and-media-coverage',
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
      path: '/explore/summits-and-awards',
    },
    items: [
      {
        label: 'Workshops & webinars',
        description: 'Indian Green Champions League and continuous sustainability workshops.',
        path: '/explore/workshops-and-webinars',
      },
      {
        label: 'Training calendar',
        description: 'Upcoming facilitator certification courses and plant training schedules.',
        path: '/explore/training-calendar',
      },
      {
        label: 'Past event highlights',
        description: 'Recaps from national summits, awards, and waste management conferences.',
        path: '/explore/past-event-highlights',
      },
    ],
  },
];
