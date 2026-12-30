import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { EVENTS_PAGE_DATA } from '@/data/events';
import {
  ABOUT_GREENCO_DATA,
  CERTIFICATIONS_AND_SERVICES_DATA,
  RATING_FRAMEWORK_DATA,
} from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { RESOURCES_PAGE_DATA } from '@/data/resources';

/**
 * Dedicated microsite definitions for every dropdown menu item across PRIMARY_NAV_ITEMS.
 * Structured for 4 clean editorial sections (Header band, Overview, Key Focus, Closing CTA)
 * without numerical stat boxes or capsule badges.
 */
export const TOPIC_MICROSITES = {
  // 1. About Us
  'council-overview-and-purpose': {
    eyebrow: 'About Us',
    title: 'Council Overview & Purpose',
    description:
      'Confederation of Indian Industry (CII) institutional mandate and GreenCo’s founding purpose to position India among global leaders in green business.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    callout: 'Make India one of the Global Leaders in Green Businesses.',
    scopeRows: [
      { label: 'Parent Institution', value: 'Confederation of Indian Industry (CII)' },
      { label: 'Centre of Excellence', value: 'CII–Sohrabji Godrej Green Business Centre' },
      { label: 'Approach', value: 'Voluntary, life-cycle environmental stewardship' },
    ],
    overviewHeading: 'Institutional Purpose & Mandate',
    overviewParagraphs: [
      ABOUT_GREENCO_DATA.pillars[0].text,
      ABOUT_PAGE_DATA.ciiOverview.theme,
      ...ABOUT_PAGE_DATA.ciiOverview.paragraphs,
    ],
    focusHeading: 'Core Council Priorities',
    focusItems: [
      {
        title: 'Industry-Led Environmental Governance',
        text: 'Partnering industry, government, and civil society through advisory and consultative processes to build sustainable competitiveness.',
      },
      {
        title: 'Beyond Regulatory Compliance',
        text: 'Encouraging voluntary life-cycle excellence across energy, water, materials, and greenhouse gas management.',
      },
      {
        title: 'Clean Technology & Innovation',
        text: 'Promoting clean technology adoption and peer benchmarking through CII Centres of Excellence.',
      },
    ],
    ctaLabel: 'Visit CII Official Website',
    ctaHref: 'https://www.cii.in/',
    ctaExternal: true,
  },
  'vision-mission-and-journey': {
    eyebrow: 'About Us',
    title: 'Vision, Mission & Journey',
    description:
      'Building environmental performance benchmarks across Indian industry through voluntary life-cycle excellence.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    overviewHeading: 'Guiding Direction',
    overviewParagraphs: [
      ABOUT_GREENCO_DATA.description,
      `Vision: ${ABOUT_GREENCO_DATA.pillars[1].text}`,
      `Mission: ${ABOUT_GREENCO_DATA.pillars[2].text}`,
    ],
    focusHeading: 'Strategic Pillars',
    focusItems: ABOUT_GREENCO_DATA.pillars[3].points.map((point, idx) => ({
      title: `Strategic Pillar 0${idx + 1}`,
      text: point,
    })),
    ctaLabel: 'Explore Rating System',
    ctaTo: ROUTES.RATING,
  },
  'leadership-and-governance': {
    eyebrow: 'About Us',
    title: 'Leadership & Governance',
    description:
      'GreenCo Council leadership, CII-Godrej GBC technical counsellors, and sustainability career pathways.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    overviewHeading: 'Technical Leadership & Stewardship',
    overviewParagraphs: [
      ABOUT_PAGE_DATA.careers.description,
      ABOUT_PAGE_DATA.careers.note,
      `Headquarters: ${ABOUT_PAGE_DATA.careers.address}`,
    ],
    focusHeading: 'Governance & Assessment Desk',
    focusItems: [
      {
        title: ABOUT_PAGE_DATA.careers.executiveDirector.name,
        text: `${ABOUT_PAGE_DATA.careers.executiveDirector.role} — ${ABOUT_PAGE_DATA.careers.executiveDirector.email}`,
      },
      {
        title: 'Independent Assessment Panel',
        text: 'Domain experts and CII representatives oversee impartial on-site audits and Judges’ Panel reviews.',
      },
      {
        title: 'Technical & Engineering Roles',
        text: 'Opportunities for sustainability engineers, life-cycle analysts, and sector specialists across India.',
      },
    ],
    ctaLabel: 'Connect With Leadership Desk',
    ctaTo: ROUTES.CONTACT,
  },
  'cii-green-business-centre': {
    eyebrow: 'About Us',
    title: 'CII Green Business Centre',
    description:
      'CII–Sohrabji Godrej Green Business Centre (GBC): institutional roots, green campus, and industrial sustainability mandate.',
    category: 'About Us',
    categoryPath: ROUTES.ABOUT,
    overviewHeading: 'The Institution Behind GreenCo',
    overviewParagraphs: [
      ABOUT_PAGE_DATA.gbcSection.description,
      'Through stakeholder consultation with industry leaders, policymakers, and environmental specialists, CII-Godrej GBC established GreenCo as a holistic life-cycle standard.',
    ],
    focusHeading: 'Institutional Pillars',
    focusItems: ABOUT_PAGE_DATA.gbcSection.highlights,
    ctaLabel: 'Explore Rating Framework',
    ctaTo: ROUTES.RATING,
  },

  // 2. GreenCo Rating
  'framework-and-criteria': {
    eyebrow: 'GreenCo Rating',
    title: 'Framework & Criteria',
    description:
      'Holistic life-cycle evaluation across environmental parameters for manufacturing plants and service facilities.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    overviewHeading: 'Life-Cycle Evaluation Approach',
    overviewParagraphs: [
      RATING_FRAMEWORK_DATA.description,
      'Each facility is assessed across energy, greenhouse gases, water, materials, product stewardship, supply chain, ecology, management systems, and innovation.',
    ],
    focusHeading: 'Core Evaluation Parameters',
    focusItems: RATING_FRAMEWORK_DATA.parameters.map((param) => ({
      title: param.name,
      text: param.focus,
    })),
    ctaLabel: 'Download Reference Guides',
    ctaTo: ROUTES.RESOURCES,
  },
  'rating-levels-and-benefits': {
    eyebrow: 'GreenCo Rating',
    title: 'Rating Levels & Benefits',
    description:
      'Recognition tiers from Bronze to Platinum+ alongside operational, resource, and strategic benefits for adopting facilities.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    overviewHeading: 'Why Leading Facilities Adopt GreenCo',
    overviewParagraphs: [
      RATING_PAGE_DATA.description,
      'Facilities progress through Bronze, Silver, Gold, Platinum, and Platinum+ recognition levels based on verified environmental performance.',
    ],
    focusHeading: 'Key Enterprise Benefits',
    focusItems: RATING_PAGE_DATA.benefits.corporateBenefits.slice(0, 6).map((benefit, i) => ({
      title: `Benefit 0${i + 1}`,
      text: benefit,
    })),
    ctaLabel: 'View Rated Companies',
    ctaTo: ROUTES.COMPANIES,
  },
  'process-eligibility-and-faqs': {
    eyebrow: 'GreenCo Rating',
    title: 'Process, Eligibility & FAQs',
    description:
      'Step-by-step registration, training, site assessment, certification award, and sustenance review pathway.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    overviewHeading: 'Certification Pathway & Eligibility',
    overviewParagraphs: [
      'Manufacturing plants, Indian Railway units, airports, and service campuses are eligible to apply for GreenCo Rating.',
      'The certification pathway combines capacity-building training, handholding visits, independent on-site assessment, and annual sustenance reviews.',
    ],
    focusHeading: 'Certification Stages',
    focusItems: RATING_PAGE_DATA.process.steps.map((s) => ({
      title: `${s.step}. ${s.title}`,
      text: s.summary,
    })),
    ctaLabel: 'Apply for GreenCo Rating',
    ctaTo: `${ROUTES.CONTACT}?service=GreenCo+Rating+Application`,
  },
  'greenco-lite': {
    eyebrow: 'GreenCo Rating',
    title: 'GreenCo Lite & State Programs',
    description:
      'Streamlined rating pathway and State Pollution Control Board (RSPCB & KSPCB) collaborations for emerging industrial units.',
    category: 'GreenCo Rating',
    categoryPath: ROUTES.RATING,
    overviewHeading: 'State Regulatory Collaborations',
    overviewParagraphs: [
      RATING_PAGE_DATA.statePrograms.rspcb.summary,
      RATING_PAGE_DATA.statePrograms.kspcb.summary,
    ],
    focusHeading: 'State Program Highlights',
    focusItems: [
      {
        title: RATING_PAGE_DATA.statePrograms.rspcb.name,
        text: RATING_PAGE_DATA.statePrograms.rspcb.extraPrivileges.join(' '),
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
    eyebrow: 'Solutions & Services',
    title: 'Sustainability Strategy',
    description:
      'Tailored green roadmaps, corporate resource efficiency blueprints, and organizational decarbonization planning.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Advisory Practice Overview',
    overviewParagraphs: [
      CERTIFICATIONS_AND_SERVICES_DATA.servicesDescription,
      'CII-Godrej GBC works directly with corporate leadership and plant teams to align capital allocation with long-term environmental targets.',
    ],
    focusHeading: 'Strategy Offerings',
    focusItems: CERTIFICATIONS_AND_SERVICES_DATA.services.slice(0, 3).map((s) => ({
      title: s.title,
      text: s.summary,
    })),
    ctaLabel: 'Request Strategy Consultation',
    ctaTo: `${ROUTES.CONTACT}?service=Green+Strategy+and+Roadmap`,
  },
  'net-zero-and-decarbonisation': {
    eyebrow: 'Solutions & Services',
    title: 'Net Zero & Decarbonisation',
    description:
      'Net Zero Operational Carbon verification, Science Based Targets roadmaps, GHG accounting, and CBAM readiness.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Operational Decarbonization Pathways',
    overviewParagraphs: [
      CERTIFICATIONS_AND_SERVICES_DATA.certifications[2].description,
      'Advisory engagements cover Scope 1, 2, and 3 baseline auditing, renewable energy transition, and export compliance readiness.',
    ],
    focusHeading: 'Decarbonization Services',
    focusItems: [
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
    eyebrow: 'Solutions & Services',
    title: 'Water, Waste & Circularity',
    description:
      'Zero Waste to Landfill and Water Neutrality facility certifications advancing closed-loop industrial operations.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Circularity & Water Stewardship',
    overviewParagraphs: [
      'Standalone facility-level verification pathways recognizing breakthroughs in circular material recovery and water-positive operations.',
      'Designed to help industrial campuses eliminate landfill dependency and measurably reduce freshwater consumption.',
    ],
    focusHeading: 'Specialized Certifications',
    focusItems: [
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
    eyebrow: 'Solutions & Services',
    title: 'LCA, Carbon & Supply Chain',
    description:
      'ISO-aligned Life Cycle Assessment, corporate GHG inventorization, climate risk modeling, and green procurement.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Life-Cycle & Value-Chain Assessment',
    overviewParagraphs: [
      'Quantifying cradle-to-gate and cradle-to-grave environmental footprints enables enterprises to target high-impact emission hotspots.',
      'Climate risk modeling and supply chain assessments strengthen operational resilience across manufacturing plants and logistics networks.',
    ],
    focusHeading: 'Technical Services',
    focusItems: [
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
    eyebrow: 'Solutions & Services',
    title: 'Training & Implementation',
    description:
      'Capacity building workshops, CII e-learning courses, and accredited GreenCo facilitator implementation support.',
    category: 'Solutions & Services',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Building Internal Plant Capability',
    overviewParagraphs: [
      'CII-Godrej GBC conducts structured training workshops covering GreenCo parameters, measurement templates, and global case studies.',
      'Accredited GreenCo facilitators partner with facilities to structure data, identify engineering opportunities, and prepare for final assessment.',
    ],
    focusHeading: 'Training & Handholding Support',
    focusItems: [
      {
        title: 'Cross-Functional Team Workshops',
        text: 'Aligning plant engineering, EHS, operations, and procurement teams on GreenCo Version 3 criteria.',
      },
      {
        title: 'Accredited Facilitator Guidance',
        text: 'Certified professionals supporting units from baseline gap analysis through final assessment readiness.',
      },
    ],
    ctaLabel: 'Browse Accredited Facilitators',
    ctaTo: `${ROUTES.RESOURCES}#facilitators`,
  },

  // 4. Impact & Initiatives
  'impact-dashboard': {
    eyebrow: 'Impact & Initiatives',
    title: 'Impact Dashboard',
    description:
      'National environmental scorecard tracking climate mitigation, energy conservation, water stewardship, and circularity.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.IMPACT,
    overviewHeading: 'Measurable Ecological Outcomes',
    overviewParagraphs: [
      'GreenCo-rated facilities track and verify operational improvements across energy, carbon emissions, freshwater use, and material circularity.',
      'Continuous benchmarking enables Indian industry to pair ecological stewardship with long-term operational efficiency.',
    ],
    focusHeading: 'Core Impact Dimensions',
    focusItems: [
      {
        title: 'Climate & Decarbonization',
        text: 'Sustained reduction in operational Scope 1 and Scope 2 greenhouse gas intensity across manufacturing and service campuses.',
      },
      {
        title: 'Energy & Renewable Transition',
        text: 'Accelerated adoption of solar, wind, and energy-efficiency retrofits across industrial plants.',
      },
      {
        title: 'Water & Circularity',
        text: 'Closed-loop effluent recycling, rainwater harvesting, and diversion of industrial waste from landfills.',
      },
    ],
    ctaLabel: 'Explore Full Impact Page',
    ctaTo: ROUTES.IMPACT,
  },
  'sector-wise-impact': {
    eyebrow: 'Impact & Initiatives',
    title: 'Sector-Wise Impact',
    description:
      'Adoption outcomes across manufacturing, Indian Railways workshops, public sector enterprises, and SMEs.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.IMPACT,
    overviewHeading: 'Cross-Sectoral Adoption',
    overviewParagraphs: [
      'GreenCo serves diverse industrial and service sectors—from heavy manufacturing and automotive to pharmaceuticals, railways, and aviation campuses.',
      'Sector-specific benchmarking helps facilities adopt proven resource-conservation practices tailored to their operational profile.',
    ],
    focusHeading: 'Key Participating Sectors',
    focusItems: RATING_PAGE_DATA.eligibleSectors.slice(0, 6).map((sector) => ({
      title: sector,
      text: 'Active industrial sector participating in CII-GreenCo life-cycle environmental rating.',
    })),
    ctaLabel: 'View Rated Companies Directory',
    ctaTo: ROUTES.COMPANIES,
  },
  'success-stories-and-annual-reports': {
    eyebrow: 'Impact & Initiatives',
    title: 'Success Stories & Annual Reports',
    description:
      'Verified plant transformation stories and multi-year GreenCo Annual Sustainability Reports.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.RESOURCES,
    overviewHeading: 'Documented Industrial Transformation',
    overviewParagraphs: [
      'GreenCo Annual Reports and verified plant case studies chronicle practical engineering interventions and sustainability milestones across India.',
      'Explore annual publications documenting sector-wide progress, awardees, and emerging clean technology trends.',
    ],
    focusHeading: 'Featured Publications',
    focusItems: RESOURCES_PAGE_DATA.publications.slice(0, 4).map((pub) => ({
      title: pub.title,
      text: pub.description || 'Official CII-GreenCo annual sustainability publication.',
    })),
    ctaLabel: 'Browse All Publications',
    ctaTo: `${ROUTES.RESOURCES}#publications`,
  },
  'auto-supply-chain-coalition': {
    eyebrow: 'Impact & Initiatives',
    title: 'Auto Supply Chain Coalition',
    description:
      'Collaborative OEM and Tier-1/Tier-2 programmes advancing clean automotive supply chains and state alliances.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    overviewHeading: 'Decarbonizing Automotive Value Chains',
    overviewParagraphs: [
      'Leading automotive OEMs partner with CII-Godrej GBC to onboard component suppliers onto the GreenCo Rating System.',
      'Supplier cohorts receive structured handholding to reduce energy intensity, conserve water, and build Scope 3 transparency.',
    ],
    focusHeading: 'Coalition Focus Areas',
    focusItems: [
      {
        title: 'OEM & Tier-1 Alignment',
        text: 'Shared sustainability expectations and technical mentoring across automotive supplier ecosystems.',
      },
      {
        title: 'Supplier Capability Building',
        text: 'Cluster workshops equipping component manufacturers with life-cycle assessment and resource-efficiency tools.',
      },
    ],
    ctaLabel: 'Explore Initiatives',
    ctaTo: ROUTES.INITIATIVES,
  },
  'materials-circularity': {
    eyebrow: 'Impact & Initiatives',
    title: 'Materials Circularity',
    description:
      'Closed-loop resource recovery, industrial symbiosis, and Zero Waste to Landfill diversion initiatives.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.SOLUTIONS,
    overviewHeading: 'Advancing Circular Industrial Systems',
    overviewParagraphs: [
      CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].description,
      'Facilities evaluate raw material conservation, recycled content, packaging optimization, and safe co-processing pathways.',
    ],
    focusHeading: 'Circularity Priorities',
    focusItems: [
      {
        title: 'Zero Waste to Landfill',
        text: 'Comprehensive material segregation, composting, recycling, and co-processing to eliminate landfill disposal.',
      },
      {
        title: 'Packaging & Material Stewardship',
        text: 'Reducing virgin material intensity and redesigning industrial packaging for multi-cycle reuse.',
      },
    ],
    ctaLabel: 'Explore Certifications',
    ctaTo: ROUTES.SOLUTIONS,
  },
  'greenco-forums': {
    eyebrow: 'Impact & Initiatives',
    title: 'GreenCo Forums',
    description:
      'Regional peer-learning forums across India sharing plant-level energy, water, and waste conservation best practices.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    overviewHeading: 'Collaborative Peer Learning',
    overviewParagraphs: [
      'GreenCo Forums bring together sustainability leaders and plant engineers across regional industrial corridors.',
      'Member facilities exchange practical case studies, host plant walkthroughs, and accelerate collective decarbonization.',
    ],
    focusHeading: 'Forum Activities',
    focusItems: [
      {
        title: 'Plant-to-Plant Walkthroughs',
        text: 'Cross-sector engineering teams visit benchmark GreenCo-rated facilities to replicate proven solutions.',
      },
      {
        title: 'Regional Knowledge Exchange',
        text: 'Regular technical sessions addressing shared regional water, energy, and waste challenges.',
      },
    ],
    ctaLabel: 'Explore Initiatives',
    ctaTo: ROUTES.INITIATIVES,
  },
  'msme-and-sector-programmes': {
    eyebrow: 'Impact & Initiatives',
    title: 'MSME & Sector Programmes',
    description:
      'Dedicated support helping small and medium enterprises cut resource intensity and achieve GreenCo certification.',
    category: 'Impact & Initiatives',
    categoryPath: ROUTES.INITIATIVES,
    overviewHeading: 'Empowering Small & Medium Enterprises',
    overviewParagraphs: [
      'Tailored MSME programmes guide smaller manufacturing units through baseline measurement, energy conservation, and cost-effective green upgrades.',
      'Cluster-based handholding and state regulatory partnerships make GreenCo adoption accessible and practical.',
    ],
    focusHeading: 'MSME Support Pathways',
    focusItems: [
      {
        title: 'Cluster-Based Handholding',
        text: 'Structured technical assistance helping MSMEs reduce energy waste and lower operating costs.',
      },
      {
        title: 'State Board Recognition',
        text: 'Alignment with State Pollution Control Board incentives for GreenCo-rated enterprises.',
      },
    ],
    ctaLabel: 'Apply for MSME Support',
    ctaTo: `${ROUTES.CONTACT}?service=MSME+GreenCo+Programme`,
  },

  // 5. Knowledge Centre
  'reports-and-guidelines': {
    eyebrow: 'Knowledge Centre',
    title: 'Reports & Guidelines',
    description:
      'GreenCo Rating System Version 3 reference manuals, enrollment forms, and facilitator qualification guides.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    overviewHeading: 'Official Technical Documentation',
    overviewParagraphs: [
      'Access official GreenCo Version 3 reference guidelines, unit enrollment forms, and facilitator accreditation criteria.',
      'These documents provide scoring methodologies, documentation templates, and assessment requirements for participating facilities.',
    ],
    focusHeading: 'Reference Guides',
    focusItems: RESOURCES_PAGE_DATA.referenceGuides.map((g) => ({
      title: g.title,
      text: g.description,
    })),
    ctaLabel: 'Open Knowledge Centre',
    ctaTo: `${ROUTES.RESOURCES}#guides`,
  },
  'case-studies-and-toolkits': {
    eyebrow: 'Knowledge Centre',
    title: 'Case Studies & Toolkits',
    description:
      'Real-world plant transformation studies and implementation toolkits across Indian manufacturing and services.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    overviewHeading: 'Verified Plant Implementation Insights',
    overviewParagraphs: [
      'Explore practical sustainability interventions implemented by GreenCo-rated manufacturing and service facilities across India.',
      'Case studies highlight replicable engineering approaches across energy efficiency, water conservation, and waste reduction.',
    ],
    focusHeading: 'Toolkit Focus Areas',
    focusItems: [
      {
        title: 'Energy & Renewable Integration',
        text: 'Practical blueprints for heat recovery, compressed air optimization, and onsite solar deployment.',
      },
      {
        title: 'Water & Waste Circularity',
        text: 'Zero liquid discharge configurations, rainwater harvesting, and material recovery workflows.',
      },
    ],
    ctaLabel: 'Browse All Case Studies',
    ctaTo: `${ROUTES.RESOURCES}#case-studies`,
  },
  'blogs-and-expert-articles': {
    eyebrow: 'Knowledge Centre',
    title: 'Blogs & Expert Articles',
    description:
      'Insights and technical guidance from CII Certified GreenCo Facilitators and sector specialists.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    overviewHeading: 'Perspectives from Accredited Experts',
    overviewParagraphs: [
      'CII Certified GreenCo Facilitators share field insights on life-cycle assessment, decarbonization roadmaps, and audit preparation.',
      'Connect with accredited professionals across India to support your facility’s sustainability journey.',
    ],
    focusHeading: 'Expert Guidance Areas',
    focusItems: [
      {
        title: 'Assessment Readiness',
        text: 'Structuring cross-functional plant documentation and KPIs aligned with GreenCo Version 3.',
      },
      {
        title: 'Sectoral Decarbonization',
        text: 'Technical perspectives on CBAM compliance, Scope 3 tracking, and clean process engineering.',
      },
    ],
    ctaLabel: 'View Facilitators Directory',
    ctaTo: `${ROUTES.RESOURCES}#facilitators`,
  },
  'videos-and-media-coverage': {
    eyebrow: 'Knowledge Centre',
    title: 'Videos & Media Coverage',
    description:
      'Technical video briefings, GreenCo facility showcases, and national sustainability press highlights.',
    category: 'Knowledge Centre',
    categoryPath: ROUTES.RESOURCES,
    overviewHeading: 'Visual Showcases & Press Archive',
    overviewParagraphs: [
      'Explore video reels showcasing renewable solar arrays, clean industrial lines, wind energy installations, and campus biodiversity.',
      'Follow national media coverage of CII GreenCo Summits, state MoUs, and corporate sustainability milestones.',
    ],
    focusHeading: 'Featured Media Tracks',
    focusItems: [
      {
        title: 'Facility Video Reels',
        text: 'Visual walkthroughs of benchmark GreenCo-rated plants and renewable energy campuses.',
      },
      {
        title: 'Press & Industry Recognition',
        text: 'Highlights from national environmental award ceremonies and policy partnerships.',
      },
    ],
    ctaLabel: 'Open Video Archive',
    ctaTo: `${ROUTES.RESOURCES}#videos`,
  },

  // 6. Events & Engagement
  'summits-and-awards': {
    eyebrow: 'Events & Engagement',
    title: 'Summits & Awards',
    description:
      'CII GreenCo Summit and the CII National Award for Environmental Best Practices.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    overviewHeading: 'National Flagship Gatherings',
    overviewParagraphs: [
      'CII-Godrej GBC convenes annual national summits and award platforms celebrating industrial ecological leadership across India.',
      'Events bring together CXOs, plant heads, policymakers, and clean-technology providers.',
    ],
    focusHeading: 'Flagship Platforms',
    focusItems: EVENTS_PAGE_DATA.flagshipEvents.map((ev) => ({
      title: ev.title,
      text: `${ev.venue} — ${ev.description}`,
    })),
    ctaLabel: 'View Full Event Calendar',
    ctaTo: ROUTES.EVENTS,
  },
  'workshops-and-webinars': {
    eyebrow: 'Events & Engagement',
    title: 'Workshops & Webinars',
    description:
      'CII Indian Green Champions League and continuous industrial sustainability workshops.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    overviewHeading: 'Interactive Learning & Leagues',
    overviewParagraphs: [
      EVENTS_PAGE_DATA.flagshipEvents[0].description,
      'Focused technical webinars and workshops keep plant teams updated on evolving environmental standards and best practices.',
    ],
    focusHeading: 'Engagement Formats',
    focusItems: [
      {
        title: EVENTS_PAGE_DATA.flagshipEvents[0].title,
        text: EVENTS_PAGE_DATA.flagshipEvents[0].venue,
      },
      {
        title: 'Technical Sustainability Webinars',
        text: 'Live sessions on CBAM readiness, water neutrality, zero waste to landfill, and Scope 3 accounting.',
      },
    ],
    ctaLabel: 'Explore Events & Programs',
    ctaTo: `${ROUTES.EVENTS}#programs`,
  },
  'training-calendar': {
    eyebrow: 'Events & Engagement',
    title: 'Training Calendar',
    description:
      'Upcoming GreenCo facilitator qualification courses, advanced plant trainings, and CII e-learning schedules.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    overviewHeading: 'Structured Capability Building',
    overviewParagraphs: [
      'Training programmes equip plant teams and sustainability professionals with practical mastery of the GreenCo Rating System.',
      'Choose from in-plant workshops, facilitator accreditation courses, and CII e-learning modules.',
    ],
    focusHeading: 'Training Tracks',
    focusItems: [
      {
        title: 'CII GreenCo Facilitator Qualification',
        text: 'Structured training and examination certifying sustainability consultants and plant leads.',
      },
      {
        title: 'On-Site CFT Capacity Building',
        text: 'Tailored workshops for cross-functional plant teams starting their GreenCo rating journey.',
      },
    ],
    ctaLabel: 'Request Training Schedule',
    ctaTo: `${ROUTES.CONTACT}?service=Training+%26+Workshop`,
  },
  'past-event-highlights': {
    eyebrow: 'Events & Engagement',
    title: 'Past Event Highlights',
    description:
      'Recaps and milestones from national GreenCo Summits, environmental awards, and waste management conferences.',
    category: 'Events & Engagement',
    categoryPath: ROUTES.EVENTS,
    overviewHeading: 'Milestones & Recognition Archive',
    overviewParagraphs: [
      'Over a decade of national summits and award platforms has spotlighted India’s most resource-efficient manufacturing and service campuses.',
      'Each edition convenes technical tracks, clean-tech exhibitions, and Plaque & Award ceremonies.',
    ],
    focusHeading: 'Archive Highlights',
    focusItems: [
      {
        title: 'CII GreenCo Summit & Awards',
        text: 'Annual recognition of industrial leaders driving India’s net-zero and circularity transition.',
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
