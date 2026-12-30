import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { EVENTS_PAGE_DATA } from '@/data/events';
import {
  ABOUT_GREENCO_DATA,
  CERTIFICATIONS_AND_SERVICES_DATA,
  NATIONAL_SCORECARD_DATA,
  RATING_FRAMEWORK_DATA,
} from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { CASE_STUDIES_DATA, FACILITATORS_DIRECTORY, RESOURCES_PAGE_DATA } from '@/data/resources';

/**
 * Dedicated microsite definitions for every dropdown menu item across PRIMARY_NAV_ITEMS.
 * Each slug renders an isolated, topic-specific page instead of a generic parent page.
 */
export const TOPIC_MICROSITES = {
  // 1. About Us
  'council-overview-and-purpose': {
    eyebrow: 'About Us • Council & Purpose',
    title: 'Council Overview & Purpose',
    description:
      'Confederation of Indian Industry (CII) institutional mandate and GreenCo’s founding purpose: Make India one of the Global Leaders in Green Businesses.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    metrics: ABOUT_PAGE_DATA.ciiOverview.metrics,
    highlights: [
      {
        title: 'Founding Purpose',
        text: ABOUT_GREENCO_DATA.pillars[0].text,
      },
      {
        title: '2024–25 CII Theme',
        text: ABOUT_PAGE_DATA.ciiOverview.theme,
      },
      ...ABOUT_PAGE_DATA.ciiOverview.paragraphs.map((p, idx) => ({
        title: `Institutional Mandate 0${idx + 1}`,
        text: p,
      })),
    ],
    ctaLabel: 'Visit CII Official Website',
    ctaHref: 'https://www.cii.in/',
    ctaExternal: true,
  },
  'vision-mission-and-journey': {
    eyebrow: 'About Us • Vision & Mission',
    title: 'Vision, Mission & Journey',
    description:
      'Building environmental performance benchmarks across Indian industry since 2011 through voluntary life-cycle excellence.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    metrics: [
      { value: '2011', label: 'Year GreenCo Launched' },
      { value: '1,000+', label: 'GreenCo Rated Companies' },
      { value: '1,500+', label: 'Companies Working on GreenCo' },
      { value: '₹5,136 Cr', label: 'Verified Resource Savings' },
    ],
    highlights: [
      {
        title: 'Vision',
        text: ABOUT_GREENCO_DATA.pillars[1].text,
      },
      {
        title: 'Mission',
        text: ABOUT_GREENCO_DATA.pillars[2].text,
      },
      {
        title: 'Strategy',
        text: ABOUT_GREENCO_DATA.pillars[3].points.join(' • '),
      },
    ],
    ctaLabel: 'Apply for GreenCo Rating',
    ctaTo: `${ROUTES.CONTACT}?service=GreenCo+Rating+Application`,
  },
  'leadership-and-governance': {
    eyebrow: 'About Us • Leadership & Governance',
    title: 'Leadership & Governance',
    description:
      'GreenCo Council leadership, CII-Godrej GBC technical counsellors, and sustainability career opportunities.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    metrics: [
      { value: '12', label: 'Regional GreenCo Forums' },
      { value: '135', label: 'Accredited GreenCo Facilitators' },
      { value: 'Hyderabad', label: 'CII-Godrej GBC Headquarters' },
      { value: 'Pan-India', label: 'Assessment & Advisory Reach' },
    ],
    highlights: [
      {
        title: ABOUT_PAGE_DATA.careers.executiveDirector.name,
        text: `${ABOUT_PAGE_DATA.careers.executiveDirector.role} • ${ABOUT_PAGE_DATA.careers.executiveDirector.email} • ${ABOUT_PAGE_DATA.careers.executiveDirector.phone}`,
      },
      {
        title: 'Headquarters Address',
        text: ABOUT_PAGE_DATA.careers.address,
      },
      {
        title: 'Technical & Assessment Careers',
        text: ABOUT_PAGE_DATA.careers.note,
      },
    ],
    ctaLabel: 'Connect With Leadership Desk',
    ctaTo: ROUTES.CONTACT,
  },
  'cii-green-business-centre': {
    eyebrow: 'About Us • Centre of Excellence',
    title: 'CII Green Business Centre',
    description:
      'CII–Sohrabji Godrej Green Business Centre (GBC): institutional roots, green campus, and industrial sustainability mandate.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    metrics: [
      { value: '120+', label: 'Industry Experts Consulted at Launch' },
      { value: '10', label: 'Ecological Evaluation Parameters' },
      { value: '1,000', label: 'Total Assessment Points' },
      { value: '2', label: 'SPCB MoUs (RSPCB & KSPCB)' },
    ],
    highlights: ABOUT_PAGE_DATA.gbcSection.highlights,
    ctaLabel: 'Explore Rating Framework',
    ctaTo: ROUTES.RATING,
  },

  // 2. GreenCo Rating
  'framework-and-criteria': {
    eyebrow: 'GreenCo Rating • Evaluation Matrix',
    title: 'Framework & Criteria',
    description:
      '1,000-point life-cycle evaluation across 10 holistic environmental parameters for manufacturing plants and service facilities.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    metrics: [
      { value: '1,000 pts', label: 'Total Holistic Score' },
      { value: '10', label: 'Environmental Parameters' },
      { value: '3 Years', label: 'Certification Validity' },
      { value: '6 Months', label: 'Assessment Cycle' },
    ],
    highlights: RATING_FRAMEWORK_DATA.parameters.map((param) => ({
      title: `${param.name} (${param.points} pts)`,
      text: param.focus,
    })),
    ctaLabel: 'Download Version 3 Guidelines',
    ctaTo: ROUTES.RESOURCES,
  },
  'rating-levels-and-benefits': {
    eyebrow: 'GreenCo Rating • Tiers & Gains',
    title: 'Rating Levels & Benefits',
    description:
      'Bronze to Platinum+ certification tiers, operational resource savings, and verified national scorecard gains.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    metrics: RATING_PAGE_DATA.recognitionTiers.map((t) => ({
      value: t.threshold,
      label: `${t.tier} Tier`,
    })),
    highlights: RATING_PAGE_DATA.benefits.corporateBenefits.slice(0, 6).map((benefit, i) => ({
      title: `Enterprise Benefit 0${i + 1}`,
      text: benefit,
    })),
    ctaLabel: 'View Rated Companies',
    ctaTo: ROUTES.COMPANIES,
  },
  'process-eligibility-and-faqs': {
    eyebrow: 'GreenCo Rating • Certification Pathway',
    title: 'Process, Eligibility & FAQs',
    description:
      'Step-by-step 6-stage registration, site assessment, validity, and common eligibility questions.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    metrics: [
      { value: '6 Stages', label: 'Certification Workflow' },
      { value: '3–5 Mos', label: 'Typical Completion Cycle' },
      { value: '10–25', label: 'Cross-Functional Team Size' },
      { value: '3 Years', label: 'Plaque & Rating Validity' },
    ],
    highlights: RATING_PAGE_DATA.process.steps.map((s) => ({
      title: `${s.step}. ${s.title}`,
      text: s.summary,
    })),
    ctaLabel: 'Register Your Facility',
    ctaTo: `${ROUTES.CONTACT}?service=GreenCo+Rating+Application`,
  },
  'greenco-lite': {
    eyebrow: 'GreenCo Rating • Emerging Units',
    title: 'GreenCo Lite & State Programs',
    description:
      'Streamlined rating pathway and State Pollution Control Board (RSPCB & KSPCB) partnerships for emerging industrial units.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    metrics: [
      { value: '150', label: 'SMEs Working on Rating' },
      { value: '120', label: 'GreenCo Rated SMEs' },
      { value: '₹35M / yr', label: 'Annual SME Savings' },
      { value: '2 MoUs', label: 'RSPCB & KSPCB Alliances' },
    ],
    highlights: [
      {
        title: RATING_PAGE_DATA.statePrograms.rspcb.name,
        text: RATING_PAGE_DATA.statePrograms.rspcb.summary,
      },
      {
        title: RATING_PAGE_DATA.statePrograms.kspcb.name,
        text: RATING_PAGE_DATA.statePrograms.kspcb.summary,
      },
    ],
    ctaLabel: 'Apply for GreenCo Lite',
    ctaTo: `${ROUTES.CONTACT}?service=GreenCo+Lite`,
  },

  // 3. Solutions & Services
  'sustainability-strategy': {
    eyebrow: 'Solutions & Services • Strategy',
    title: 'Sustainability Strategy',
    description:
      'Tailored green roadmaps, corporate resource efficiency blueprints, and organizational decarbonization planning.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: '6', label: 'Core Advisory Practices' },
      { value: 'ISO', label: 'Standards-Aligned Methodologies' },
      { value: 'Scope 1–3', label: 'Full Value-Chain Coverage' },
      { value: 'Pan-India', label: 'On-Site Engineering Support' },
    ],
    highlights: CERTIFICATIONS_AND_SERVICES_DATA.services.slice(0, 3).map((s) => ({
      title: s.title,
      text: s.summary,
    })),
    ctaLabel: 'Request Strategy Consultation',
    ctaTo: `${ROUTES.CONTACT}?service=Green+Strategy+and+Roadmap`,
  },
  'net-zero-and-decarbonisation': {
    eyebrow: 'Solutions & Services • Decarbonization',
    title: 'Net Zero & Decarbonisation',
    description:
      'Net Zero Operational Carbon verification, Science Based Targets roadmaps, GHG accounting, and CBAM readiness.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: '20.4 GWp', label: 'Renewable Energy Enabled' },
      { value: 'Scope 1 & 2', label: 'Operational Net Zero Verification' },
      { value: 'CBAM', label: 'Export Compliance Readiness' },
      { value: 'SBTi', label: 'Multi-Horizon Pathways' },
    ],
    highlights: [
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[2].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.certifications[2].description,
      },
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.services[1].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.services[1].summary,
      },
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.services[3].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.services[3].summary,
      },
    ],
    ctaLabel: 'Request Net Zero Advisory',
    ctaTo: `${ROUTES.CONTACT}?service=Net+Zero+Roadmap`,
  },
  'water-waste-and-circularity': {
    eyebrow: 'Solutions & Services • Circularity',
    title: 'Water, Waste & Circularity',
    description:
      'Zero Waste to Landfill and Water Neutrality facility certifications advancing closed-loop industrial operations.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: '99%+', label: 'Landfill Diversion Target' },
      { value: 'Water+', label: 'Watershed & Recycling Stewardship' },
      { value: 'Closed-Loop', label: 'Material & Effluent Recovery' },
      { value: 'Verified', label: 'Third-Party Site Audit' },
    ],
    highlights: [
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].description,
      },
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].description,
      },
    ],
    ctaLabel: 'Apply for Certification',
    ctaTo: `${ROUTES.CONTACT}?service=Zero+Waste+%26+Water+Neutrality`,
  },
  'lca-carbon-and-supply-chain': {
    eyebrow: 'Solutions & Services • Life-Cycle & Risk',
    title: 'LCA, Carbon & Supply Chain',
    description:
      'ISO-aligned Life Cycle Assessment, Scope 1–3 GHG inventorization, climate risk modeling, and green procurement.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: 'ISO 14040', label: 'Life Cycle Assessment Standard' },
      { value: 'Scope 1–3', label: 'Corporate GHG Inventorization' },
      { value: 'Physical', label: '& Transition Climate Risk' },
      { value: 'CBAM', label: 'Embedded Emissions Accounting' },
    ],
    highlights: [
      CERTIFICATIONS_AND_SERVICES_DATA.services[0],
      CERTIFICATIONS_AND_SERVICES_DATA.services[4],
      CERTIFICATIONS_AND_SERVICES_DATA.services[5],
    ].map((s) => ({
      title: s.title,
      text: s.summary,
    })),
    ctaLabel: 'Request LCA / GHG Study',
    ctaTo: `${ROUTES.CONTACT}?service=Life+Cycle+Assessment+(LCA)`,
  },
  'training-and-implementation': {
    eyebrow: 'Solutions & Services • Capability Building',
    title: 'Training & Implementation',
    description:
      'Capacity building workshops, CII e-learning courses, and accredited GreenCo facilitator implementation support.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: '2-Day', label: 'Advanced Plant Training' },
      { value: '135', label: 'Accredited GreenCo Facilitators' },
      { value: 'On-Site', label: 'Handholding Implementation Visits' },
      { value: 'CII eLearn', label: 'Digital Sustainability Modules' },
    ],
    highlights: [
      {
        title: 'Cross-Functional Team (CFT) Training',
        text: 'Intensive 2-day workshops aligning plant engineering, EHS, and procurement teams on Version 3 criteria.',
      },
      {
        title: 'Accredited Facilitator Support',
        text: `${FACILITATORS_DIRECTORY.length} CII Certified GreenCo Facilitators supporting units nationwide.`,
      },
    ],
    ctaLabel: 'Browse Accredited Facilitators',
    ctaTo: `${ROUTES.RESOURCES}#facilitators`,
  },

  // 4. Impact & Initiatives
  'impact-dashboard': {
    eyebrow: 'Impact & Initiatives • National Scorecard',
    title: 'Impact Dashboard',
    description:
      'Interactive national scorecard of GHG mitigation, energy conservation, water savings, and ₹5,136 Cr monetary gains.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.IMPACT,
    metrics: NATIONAL_SCORECARD_DATA.chapters.map((c) => ({
      value: `${c.headlineMetric.value} ${c.headlineMetric.unit}`,
      label: c.title,
    })),
    highlights: NATIONAL_SCORECARD_DATA.chapters.map((c) => ({
      title: `${c.code} — ${c.title}`,
      text: c.tagline,
    })),
    ctaLabel: 'Explore Full Impact Page',
    ctaTo: ROUTES.IMPACT,
  },
  'sector-wise-impact': {
    eyebrow: 'Impact & Initiatives • Sector Adoption',
    title: 'Sector-Wise Impact',
    description:
      'Adoption outcomes across manufacturing, Indian Railways workshops, public sector enterprises, and SMEs.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.IMPACT,
    metrics: [
      { value: '1,000+', label: 'Rated Plants & Campuses' },
      { value: '102', label: 'Indian Railway Units Certified' },
      { value: '120', label: 'GreenCo Rated SMEs' },
      { value: '20+', label: 'Industrial Sectors Covered' },
    ],
    highlights: (RATING_PAGE_DATA.eligibleSectors || []).slice(0, 6).map((sector) => ({
      title: typeof sector === 'string' ? sector : sector.name || sector.title,
      text:
        typeof sector === 'string'
          ? 'Active sector participating in CII-GreenCo life-cycle environmental rating.'
          : sector.description || 'Active sector participating in CII-GreenCo environmental rating.',
    })),
    ctaLabel: 'View Rated Companies Directory',
    ctaTo: ROUTES.COMPANIES,
  },
  'success-stories-and-annual-reports': {
    eyebrow: 'Impact & Initiatives • Publications',
    title: 'Success Stories & Annual Reports',
    description:
      'Verified plant transformation stories and multi-year GreenCo Annual Sustainability Reports (2018–2025).',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.RESOURCES,
    metrics: [
      { value: `${CASE_STUDIES_DATA.length}`, label: 'Verified Plant Case Studies' },
      { value: '2025', label: 'Latest Annual Report' },
      { value: '₹5,136 Cr', label: 'Documented Cost Savings' },
      { value: '1,000+', label: 'Rated Benchmarks' },
    ],
    highlights: RESOURCES_PAGE_DATA.publications.slice(0, 4).map((pub) => ({
      title: `${pub.title} (${pub.year})`,
      text: pub.description || 'Official CII-GreenCo annual sustainability publication.',
    })),
    ctaLabel: 'Browse All Publications',
    ctaTo: `${ROUTES.RESOURCES}#publications`,
  },
  'auto-supply-chain-coalition': {
    eyebrow: 'Impact & Initiatives • Supply Chain',
    title: 'Auto Supply Chain Coalition',
    description:
      'Collaborative OEM and Tier-1/Tier-2 programmes advancing clean automotive supply chains and state alliances.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    metrics: [
      { value: 'OEM + Tier 1', label: 'Supply Chain Alignment' },
      { value: 'Scope 3', label: 'Upstream Emissions Reduction' },
      { value: '12', label: 'Regional Peer Forums' },
      { value: '150+', label: 'SME Suppliers Engaged' },
    ],
    highlights: [
      {
        title: 'Green Supply Chain Engagement',
        text: 'OEM leaders partner with CII-Godrej GBC to onboard Tier-1 and Tier-2 automotive component suppliers onto GreenCo.',
      },
      {
        title: 'State & Industry Alliances',
        text: 'Joint capacity-building cohorts accelerating energy efficiency, water recycling, and renewable procurement.',
      },
    ],
    ctaLabel: 'Explore Initiatives',
    ctaTo: ROUTES.INITIATIVES,
  },
  'materials-circularity': {
    eyebrow: 'Impact & Initiatives • Circular Economy',
    title: 'Materials Circularity',
    description:
      'Closed-loop resource recovery, industrial symbiosis, and Zero Waste to Landfill diversion initiatives.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.SOLUTIONS,
    metrics: [
      { value: 'Zero Waste', label: 'To Landfill Certification' },
      { value: 'Circular', label: 'Material Recovery & Reuse' },
      { value: 'Co-Processing', label: 'Industrial Symbiosis' },
      { value: 'Verified', label: 'Facility-Level Audit' },
    ],
    highlights: [
      {
        title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title,
        text: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].description,
      },
      {
        title: 'Life-Cycle Material Stewardship',
        text: 'Evaluates raw material conservation, recycled content, packaging optimization, and hazardous waste reduction.',
      },
    ],
    ctaLabel: 'Explore Certifications',
    ctaTo: ROUTES.SOLUTIONS,
  },
  'greenco-forums': {
    eyebrow: 'Impact & Initiatives • Peer Networks',
    title: 'GreenCo Forums',
    description:
      '12 regional peer-learning forums across India sharing plant-level energy, water, and waste conservation best practices.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    metrics: [
      { value: '12', label: 'Active Regional Forums' },
      { value: '16+', label: 'Core Participating Companies' },
      { value: 'Triannual', label: 'Knowledge Exchange Meets' },
      { value: 'Pan-India', label: 'Industrial Cluster Chapters' },
    ],
    highlights: [
      {
        title: 'Plant-to-Plant Best Practice Sharing',
        text: 'Cross-sector engineering teams visit benchmark GreenCo Platinum and Platinum+ facilities to replicate proven solutions.',
      },
      {
        title: 'Regional Sustainability Chapters',
        text: 'Forums convene across major industrial corridors to accelerate collective decarbonization.',
      },
    ],
    ctaLabel: 'Join a GreenCo Forum',
    ctaTo: ROUTES.INITIATIVES,
  },
  'msme-and-sector-programmes': {
    eyebrow: 'Impact & Initiatives • MSME Support',
    title: 'MSME & Sector Programmes',
    description:
      'Dedicated support helping small and medium enterprises cut resource intensity and achieve GreenCo certification.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    metrics: [
      { value: '150', label: 'SMEs Working on GreenCo' },
      { value: '120', label: 'GreenCo Rated SMEs' },
      { value: '₹35M / yr', label: 'Annual SME Cost Savings' },
      { value: 'Subsidized', label: 'Cluster & SPCB Support' },
    ],
    highlights: [
      {
        title: 'Cluster-Based Handholding',
        text: 'Structured technical assistance enabling MSMEs to measure baselines, cut energy waste, and lower operating costs.',
      },
      {
        title: 'State Pollution Control Board Partnerships',
        text: 'Collaborative frameworks with RSPCB and KSPCB recognizing GreenCo-rated MSMEs.',
      },
    ],
    ctaLabel: 'Apply for MSME Support',
    ctaTo: `${ROUTES.CONTACT}?service=MSME+GreenCo+Programme`,
  },

  // 5. Knowledge Centre
  'reports-and-guidelines': {
    eyebrow: 'Knowledge Centre • Official Manuals',
    title: 'Reports & Guidelines',
    description:
      'GreenCo Rating System Version 3 reference manuals, enrollment forms, and facilitator qualification guides.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    metrics: [
      { value: 'Version 3', label: 'Latest Manufacturing Guidelines' },
      { value: 'PDF', label: 'Official Downloadable Guides' },
      { value: '2018–2025', label: 'Annual Reports Archive' },
      { value: 'Open Access', label: 'Free Technical Documentation' },
    ],
    highlights: RESOURCES_PAGE_DATA.referenceGuides.map((g) => ({
      title: `${g.title} (${g.format})`,
      text: g.description,
    })),
    ctaLabel: 'Open Knowledge Centre',
    ctaTo: `${ROUTES.RESOURCES}#guides`,
  },
  'case-studies-and-toolkits': {
    eyebrow: 'Knowledge Centre • Case Studies',
    title: 'Case Studies & Toolkits',
    description:
      '128 real-world plant transformation studies and implementation toolkits across Indian manufacturing and services.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    metrics: [
      { value: `${CASE_STUDIES_DATA.length}`, label: 'Verified Case Studies' },
      { value: '10', label: 'GreenCo Parameter Areas' },
      { value: 'Multi-Sector', label: 'Auto, Steel, Cement, Pharma, IT' },
      { value: 'Measurable', label: 'ROI & Resource Payback Data' },
    ],
    highlights: CASE_STUDIES_DATA.slice(0, 6).map((cs) => ({
      title: cs.title || cs.company || 'GreenCo Case Study',
      text: cs.summary || cs.sector || 'Verified industrial sustainability implementation.',
    })),
    ctaLabel: 'Browse All Case Studies',
    ctaTo: `${ROUTES.RESOURCES}#case-studies`,
  },
  'blogs-and-expert-articles': {
    eyebrow: 'Knowledge Centre • Accredited Experts',
    title: 'Blogs & Expert Articles',
    description:
      'Insights and technical guidance from 135 CII Certified GreenCo Facilitators and sector specialists.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    metrics: [
      { value: `${FACILITATORS_DIRECTORY.length}`, label: 'Accredited Facilitators' },
      { value: 'Oct 2023', label: 'Updated Qualification Criteria' },
      { value: 'Pan-India', label: 'Sectoral Expert Network' },
      { value: 'Advisory', label: 'Implementation & Audit Readiness' },
    ],
    highlights: FACILITATORS_DIRECTORY.slice(0, 6).map((f) => ({
      title: f.name || f.organization || 'CII Certified Facilitator',
      text: [f.organization, f.city, f.state].filter(Boolean).join(' • ') || 'Accredited GreenCo Facilitator',
    })),
    ctaLabel: 'View Facilitators Directory',
    ctaTo: `${ROUTES.RESOURCES}#facilitators`,
  },
  'videos-and-media-coverage': {
    eyebrow: 'Knowledge Centre • Media Archive',
    title: 'Videos & Media Coverage',
    description:
      'Technical video briefings, GreenCo facility showcases, and national sustainability press highlights.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    metrics: [
      { value: '4+', label: 'Featured Facility Reels' },
      { value: 'HD Video', label: 'Solar, Wind, Industry & Ecology' },
      { value: 'Press', label: 'National Media Recognition' },
      { value: 'Webinars', label: 'Technical Briefings' },
    ],
    highlights: [
      {
        title: 'GreenCo Facility Video Reels',
        text: 'Visual walkthroughs of renewable solar arrays, clean manufacturing lines, wind power, and campus biodiversity.',
      },
      {
        title: 'Press & Industry Recognition',
        text: 'Coverage of CII GreenCo Summit awards, state SPCB MoUs, and corporate net-zero milestones.',
      },
    ],
    ctaLabel: 'Open Video Archive',
    ctaTo: `${ROUTES.RESOURCES}#videos`,
  },

  // 6. Events & Engagement
  'summits-and-awards': {
    eyebrow: 'Events & Engagement • 2026 Flagships',
    title: 'Summits & Awards',
    description:
      'CII GreenCo Summit 2026 in New Delhi and the CII National Award for Environmental Best Practices 2026 in Chennai.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    metrics: [
      { value: '18–19 Jun', label: 'CII GreenCo Summit 2026 (New Delhi)' },
      { value: '8–9 Oct', label: 'Environmental Best Practices Awards (Chennai)' },
      { value: 'CXO', label: 'Plenaries & Clean Tech Expo' },
      { value: 'National', label: 'Plaque & Award Ceremonies' },
    ],
    highlights: EVENTS_PAGE_DATA.flagshipEvents.map((ev) => ({
      title: `${ev.title} (${ev.dateRange})`,
      text: `${ev.venue} — ${ev.description}`,
    })),
    ctaLabel: 'View Full 2026 Calendar',
    ctaTo: ROUTES.EVENTS,
  },
  'workshops-and-webinars': {
    eyebrow: 'Events & Engagement • Leagues & Workshops',
    title: 'Workshops & Webinars',
    description:
      'CII Indian Green Champions League (IGCL) 2026 and continuous industrial sustainability workshops.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    metrics: [
      { value: '23 Apr – 23 May', label: 'IGCL 2026 Online League' },
      { value: 'Pan-India', label: 'Plant & Engineering Teams' },
      { value: 'Interactive', label: 'Live Technical Webinars' },
      { value: 'CII eLearn', label: 'On-Demand Modules' },
    ],
    highlights: [
      {
        title: EVENTS_PAGE_DATA.flagshipEvents[0].title,
        text: EVENTS_PAGE_DATA.flagshipEvents[0].description,
      },
      {
        title: 'Technical Sustainability Webinars',
        text: 'Focused sessions on CBAM readiness, water neutrality, zero waste to landfill, and Scope 3 accounting.',
      },
    ],
    ctaLabel: 'Explore Events & Programs',
    ctaTo: `${ROUTES.EVENTS}#programs`,
  },
  'training-calendar': {
    eyebrow: 'Events & Engagement • Training Schedule',
    title: 'Training Calendar',
    description:
      'Upcoming GreenCo facilitator qualification courses, 2-day advanced plant trainings, and CII e-learning schedules.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    metrics: [
      { value: '2-Day', label: 'GreenCo Rating Training' },
      { value: 'Quarterly', label: 'Facilitator Accreditation' },
      { value: 'Online', label: 'CII eLearning Portal' },
      { value: 'In-Plant', label: 'Custom Corporate Workshops' },
    ],
    highlights: [
      {
        title: 'CII GreenCo Facilitator Qualification',
        text: 'Structured training and examination certifying sustainability consultants and plant leads.',
      },
      {
        title: 'On-Site CFT Capacity Building',
        text: 'Tailored training for 10–25 member cross-functional teams starting their GreenCo rating journey.',
      },
    ],
    ctaLabel: 'Request Training Schedule',
    ctaTo: `${ROUTES.CONTACT}?service=Training+%26+Workshop`,
  },
  'past-event-highlights': {
    eyebrow: 'Events & Engagement • Archive',
    title: 'Past Event Highlights',
    description:
      'Recaps and milestones from national GreenCo Summits, environmental awards, and waste management conferences.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    metrics: [
      { value: '1,000+', label: 'Facilities Recognized Since 2011' },
      { value: 'Annual', label: 'GreenCo Summit Editions' },
      { value: 'Chennai', label: 'Waste Management Summit' },
      { value: 'New Delhi', label: 'Bharat Mandapam Flagship' },
    ],
    highlights: [
      {
        title: 'CII GreenCo Summit & Awards',
        text: 'Annual recognition of Platinum+ and Platinum industrial leaders driving India’s net-zero transition.',
      },
      {
        title: 'Waste Management & Circularity Summit',
        text: 'Showcasing top industrial case studies in co-processing, zero-liquid discharge, and circular recovery.',
      },
    ],
    ctaLabel: 'View All Events',
    ctaTo: ROUTES.EVENTS,
  },
};
