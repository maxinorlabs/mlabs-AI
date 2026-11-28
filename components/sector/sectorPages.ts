// The sector pages' content, one entry per sector, rendered by SectorPage. The wording is the approved copy from each
// sector's original page: keep it word for word. Only the flip books' step names are shortened, and only from the
// wall's own text. Never add figures.

import {
  Activity,
  ArrowLeftRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Calculator,
  ChartCandlestick,
  ClipboardList,
  Filter,
  FlaskConical,
  Hospital,
  Landmark,
  Megaphone,
  Monitor,
  Network,
  Package,
  Percent,
  PiggyBank,
  Plug,
  Repeat,
  RotateCcw,
  Scale,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Stethoscope,
  Store,
  TrendingUp,
  Umbrella,
  Users,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';
import type { Card } from '@/components/home/capabilitySteps';
import type { TextPart } from '@/components/motion/RevealText';
import { SECTOR_PHOTOS, leadNames, sectors } from '@/lib/sectors';
import { typesetAll } from '@/lib/typeset';

type Photo = { src: string; position?: string };

// The hero photo is the sector's card on the Home reel (SECTOR_PHOTOS), so the two never drift apart.

export type SectorPageData = {
  id: string;
  /** Short name, as on the Home reel card ("BFSI"). */
  name: string;
  /** The sector's full name, as on the Home reel card. */
  sector: string;
  /** `cta` is the main button's label; it defaults to "Talk to the team". */
  hero: { eyebrow: string; headline: TextPart[]; body: string; photo: Photo; cta?: string };
  // A sector whose full blueprint isn't ready leaves out everything between the hero and the close.
  quotes?: { eyebrow: string; heading: TextPart[]; items: string[] };
  walls?: { eyebrow: string; heading: TextPart[]; items: { title: string; body: string; steps: Card[] }[] };
  engage?: { eyebrow: string; heading: TextPart[]; items: string[] };
  stack?: {
    eyebrow: string;
    heading: TextPart[];
    intro: string;
    layers: { tier: string; description: string; groups: { label: string; items: string[] }[] }[];
  };
  /** Each card's photo, picked from a contact sheet. A card without one shows an empty frame. */
  verticals?: { eyebrow: string; heading: TextPart[]; items: { name: string; desc: string; photo?: Photo }[] };
  operators?: {
    eyebrow: string;
    heading: TextPart[];
    people: { name: string; role: string; bg: string; depth: string; slug: string; image: string }[];
  };
  // The old closing button's "Start the conversation" is carried by the enquiry form's own heading.
  close: { eyebrow: string; heading: TextPart[]; body: string };
};

const BFSI: SectorPageData = {
  id: 'bfsi',
  name: 'BFSI',
  sector: 'Banking, Financial Services & Insurance',
  hero: {
    eyebrow: 'Sector · BFSI',
    headline: [
      { text: 'Banking is the most complex sector to build in. ' },
      { text: 'We know it from the inside.', className: 'text-brand' },
    ],
    body: 'FinTech founders who move fast in BFSI without sector depth hit the same walls: regulatory non-compliance, failed bank partnerships, and integration nightmares that kill timelines. We have been inside these systems. We know where the walls are.',
    photo: SECTOR_PHOTOS.bfsi,
  },
  quotes: {
    eyebrow: 'What Clients Come to Us For',
    heading: [{ text: 'Founder quotes we hear ' }, { text: 'every week.', className: 'text-brand' }],
    items: [
      '"We\'ve crossed ₹100 Cr in disbursals but our risk model isn\'t calibrated for the portfolio size we\'re at."',
      '"Enterprise deals are coming in but our onboarding and compliance stack can\'t handle the volume."',
      '"We\'re operating in 3 states. Expanding nationally means 12 different regulatory contexts we\'re not ready for."',
      '"Our NPA rates are acceptable now but we know they\'ll blow up if we scale the book without a better model."',
    ],
  },
  walls: {
    eyebrow: 'Where Founders Get Stuck',
    heading: [{ text: 'The three walls ' }, { text: 'every BFSI founder hits.', className: 'text-brand' }],
    items: [
      {
        title: 'The Regulatory Maze',
        body: 'RBI, SEBI, IRDAI, PFRDA -- each regulator has its own framework, reporting cadence, and compliance logic. Most FinTech founders hit the wall 6 months in when they discover their product architecture conflicts with the compliance layer they did not design for.',
        steps: [
          { name: 'RBI', icon: Landmark },
          { name: 'SEBI', icon: ChartCandlestick },
          { name: 'IRDAI', icon: Umbrella },
          { name: 'PFRDA', icon: PiggyBank },
        ],
      },
      {
        title: 'The Bank Sales Cycle',
        body: 'Selling to banks and NBFCs is a 12 to 18 month process that most product founders are completely unprepared for. Procurement committees, IT security reviews, legal indemnity negotiations, and risk committee sign-offs are not problems a great product can shortcut. They require relationship capital and institutional knowledge.',
        steps: [
          { name: 'Procurement committee', icon: ClipboardList },
          { name: 'IT security review', icon: ShieldCheck },
          { name: 'Legal indemnity', icon: Scale },
          { name: 'Risk committee sign-off', icon: BadgeCheck },
        ],
      },
      {
        title: 'Integration Depth',
        body: 'Core banking systems (Finacle, Flexcube, BaNCS), CBS APIs, NACH, NPCI rails, account aggregators -- integrating with the Indian banking stack is not a sprint. Founders who underestimate it either blow the timeline or build workarounds that become tech debt that kills Series A due diligence.',
        steps: [
          { name: 'Core banking systems', icon: Server },
          { name: 'CBS APIs', icon: Plug },
          { name: 'NACH & NPCI rails', icon: ArrowLeftRight },
          { name: 'Account aggregators', icon: Network },
        ],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'What we do ' }, { text: 'in BFSI.', className: 'text-brand' }],
    items: [
      'Risk model design and portfolio calibration',
      'Regulatory compliance and multi-state expansion',
      'AI-led financial operations and underwriting',
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'banking capability stack.', className: 'text-brand' }],
    intro: 'Five layers. Every capability mapped. Select a layer to explore what sits inside it and where the leverage lives.',
    layers: [
      {
        tier: 'Product & Customer Layer',
        description: 'Financial products you offer and the customers you serve',
        groups: [
          { label: 'Financial Products', items: ['Lending & Credit', 'Payments & Wallets', 'Insurance', 'Wealth & Investments', 'Embedded Finance', 'BNPL'] },
          { label: 'Customer Segments', items: ['Retail Consumers', 'Mass Affluent & HNW', 'Small Business', 'Corporates', 'Underbanked & Rural', 'NRI Segment'] },
        ],
      },
      {
        tier: 'Distribution & GTM Layer',
        description: 'How you acquire, convert and retain financial customers',
        groups: [
          { label: 'Channels', items: ['Digital App & Web', 'Branch & Agent Network', 'DSA & Affiliate', 'Embedded Partnerships', 'Conversational Banking', 'API-led Distribution'] },
          { label: 'Acquisition & Growth', items: ['Performance Marketing', 'Referral Programs', 'Cross-Sell & Upsell', 'Lifecycle Campaigns', 'Phygital Strategy', 'Partner GTM'] },
        ],
      },
      {
        tier: 'Technology & Integration Layer',
        description: 'The infrastructure that powers your financial products',
        groups: [
          { label: 'Core Infrastructure', items: ['Core Banking System', 'LOS & LMS', 'Payment Gateway', 'API Banking Layer', 'Account Aggregator', 'NPCI Rails'] },
          { label: 'Digital Platform', items: ['Mobile Banking App', 'Merchant Dashboard', 'Partner APIs', 'Middleware & Orchestration', 'Cloud & DevOps', 'Security Architecture'] },
        ],
      },
      {
        tier: 'Data & Intelligence Layer',
        description: 'AI, analytics and risk intelligence across the financial stack',
        groups: [
          { label: 'Risk & Underwriting', items: ['Credit Scorecards', 'Fraud Detection', 'Behavioural Analytics', 'Alternate Data Models', 'Portfolio Monitoring', 'Early Warning Systems'] },
          { label: 'AI & Analytics', items: ['Customer Analytics', 'Predictive Models', 'AI Decisioning', 'NLP for Finance', 'BI Dashboards', 'Data Warehouse'] },
        ],
      },
      {
        tier: 'Compliance & Governance Layer',
        description: 'How you stay regulated, secure and operationally sound',
        groups: [
          { label: 'Regulatory Compliance', items: ['RBI Licensing & Reporting', 'SEBI & IRDAI Filings', 'KYC & AML', 'FEMA & Cross-border', 'Data Localisation', 'Audit & Certifications'] },
          { label: 'Operational Governance', items: ['Information Security', 'Business Continuity', 'Vendor Risk Management', 'Incident Response', 'Grievance Redressal', 'Board Reporting'] },
        ],
      },
    ],
  },
  verticals: {
    eyebrow: 'FinTech Sub-Verticals',
    heading: [{ text: 'Who we work with ' }, { text: 'in BFSI.', className: 'text-brand' }],
    items: [
      { name: 'Lending', desc: 'NBFC, P2P, BNPL, embedded credit. Risk model design, portfolio calibration, regulatory licensing.', photo: { src: '/images/photos/bfsi-lending.webp', position: '50% 30%' } },
      { name: 'Payments', desc: 'UPI products, payment gateways, wallet infrastructure, merchant acquiring.', photo: { src: '/images/photos/bfsi-payments.webp', position: '50% 35%' } },
      { name: 'Insurtech', desc: 'Digital distribution, claims automation, embedded insurance, IRDAI compliance architecture.', photo: { src: '/images/photos/bfsi-insurtech.webp', position: '50% 25%' } },
      { name: 'Wealthtech', desc: 'Demat, investment platforms, robo-advisory, SEBI-registered product architecture.', photo: { src: '/images/photos/bfsi-wealthtech.webp', position: '50% 25%' } },
      { name: 'Embedded Finance', desc: 'Banking-as-a-service, credit-in-checkout, embedded accounts for non-financial platforms.', photo: { src: '/images/photos/bfsi-embedded-finance.webp', position: '50% 25%' } },
      { name: 'Core Banking SaaS', desc: 'B2B technology for banks and NBFCs: CBS modernisation, API banking, digital transformation.', photo: { src: '/images/photos/bfsi-core-banking.webp', position: '50% 45%' } },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have been inside BFSI, ' }, { text: 'not just advised it.', className: 'text-brand' }],
    people: [
      {
        name: 'Manik Sood',
        role: 'Legal & Compliance',
        bg: 'ex-Paytm, ex-Zee, ex-Healthkart',
        depth: '20+ years cross-industry legal expertise spanning FinTech, real estate, e-commerce and media.',
        slug: 'manik-sood',
        image: '/team/manik-sood-v3.webp',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Building in ' }, { text: 'BFSI?', className: 'text-brand' }],
    body: 'Whether you are navigating your first regulatory approval, trying to crack a bank partnership, or scaling a loan book past the point where your current risk model holds -- start here.',
  },
};

const D2C: SectorPageData = {
  id: 'd2c',
  name: 'D2C',
  sector: 'Consumer Brands & Retail',
  hero: {
    eyebrow: 'Sector · D2C & Consumer',
    headline: [
      { text: 'You have the PMF. ' },
      { text: 'The omnichannel growth levers is where the unit economics gets complicated.', className: 'text-brand' },
    ],
    body: 'D2C in India is not a distribution problem anymore. It is a unit economics problem. The brands that reach Series A are the ones that crack contribution margin, repeat purchase, and omnichannel presence at the same time.',
    photo: SECTOR_PHOTOS.d2c,
  },
  quotes: {
    eyebrow: 'What Clients Come to Us For',
    heading: [{ text: 'Founder quotes we hear ' }, { text: 'every week.', className: 'text-brand' }],
    items: [
      '"We\'re at ₹30 Cr GMV but contribution margin is negative. Scaling revenue is making us bleed more."',
      '"We\'re spending ₹2 Cr/month on performance marketing and CAC keeps climbing with no ceiling."',
      '"Our D2C channel is maxed out. We need an offline retail playbook but have no distribution relationships."',
      '"We\'ve hit product-market fit but repeat purchase is our ceiling. Retention is broken at scale."',
    ],
  },
  walls: {
    eyebrow: 'Where Founders Get Stuck',
    heading: [{ text: 'The three walls ' }, { text: 'every D2C founder hits.', className: 'text-brand' }],
    items: [
      {
        title: 'The CAC Ceiling',
        body: 'Performance marketing CAC keeps climbing and there is no ceiling in sight. The brands spending their way to growth are the ones that run out of runway first. Sustainable D2C requires a retention engine, not just a top-of-funnel machine.',
        steps: [
          { name: 'Performance marketing', icon: Megaphone },
          { name: 'Climbing CAC', icon: TrendingUp },
          { name: 'Top-of-funnel machine', icon: Filter },
          { name: 'Retention engine', icon: Repeat },
        ],
      },
      {
        title: 'Contribution Margin Blindspot',
        body: 'Revenue is vanity. Contribution margin is sanity. Most D2C founders cannot tell you their true blended CAC, average order value trend, or month-three repeat rate without pulling four different dashboards. That blindspot is what kills the Series A conversation.',
        steps: [
          { name: 'Blended CAC', icon: Calculator },
          { name: 'Average order value', icon: ShoppingCart },
          { name: 'Month-three repeat rate', icon: RotateCcw },
          { name: 'Contribution margin', icon: Percent },
        ],
      },
      {
        title: 'The Offline Expansion Wall',
        body: 'Every D2C brand eventually needs offline distribution. General trade, modern trade, quick commerce, and direct retail all have completely different economics and relationship requirements. Founders who underestimate this try to apply D2C playbooks to a channel that does not work that way.',
        steps: [
          { name: 'General trade', icon: Store },
          { name: 'Modern trade', icon: Building2 },
          { name: 'Quick commerce', icon: Zap },
          { name: 'Direct retail', icon: ShoppingBag },
        ],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'What we do ' }, { text: 'in D2C and Consumer.', className: 'text-brand' }],
    items: [
      'Full-funnel GTM and channel strategy',
      'Offline distribution and retail expansion',
      'AI-native D2C operating system',
      'Discovery sprints: brand positioning, visual identity, ecom pivots',
      'International market expansion and launch strategy',
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'D2C capability stack.', className: 'text-brand' }],
    intro: 'Five layers. Every capability mapped. Select a layer to explore what sits inside it and where the complexity lives.',
    layers: [
      {
        tier: 'Customer Layer',
        description: 'Who buys, why they buy, and how they find you',
        groups: [
          { label: 'Segments', items: ['First-time Buyers', 'Repeat Customers', 'Loyalists & Advocates', 'Gifters', 'Institutional Buyers'] },
          { label: 'Acquisition Channels', items: ['Meta & Google Ads', 'Influencer Marketing', 'SEO & Content', 'Marketplaces', 'Referral', 'Offline & Events'] },
        ],
      },
      {
        tier: 'Product Layer',
        description: 'What you sell and how you merchandise it',
        groups: [
          { label: 'Product Strategy', items: ['Hero SKU Definition', 'Portfolio Architecture', 'Bundling & Cross-sell', 'Seasonal Planning', 'Private Label'] },
          { label: 'Merchandising', items: ['Pricing Architecture', 'Promotions & Offers', 'Catalogue Management', 'Product Content', 'Reviews & UGC'] },
        ],
      },
      {
        tier: 'Revenue Operations',
        description: 'How you convert and retain at scale',
        groups: [
          { label: 'Conversion', items: ['Website CRO', 'Cart Abandonment', 'Checkout Optimisation', 'COD to Prepaid', 'WhatsApp Commerce'] },
          { label: 'Retention', items: ['Loyalty Programme', 'Subscription Model', 'Post-purchase Journey', 'Reorder Triggers', 'Winback Campaigns'] },
        ],
      },
      {
        tier: 'Distribution Layer',
        description: 'How you reach customers across channels',
        groups: [
          { label: 'Online', items: ['Owned Website', 'Amazon & Flipkart', 'Quick Commerce', 'Social Commerce', 'B2B Portals'] },
          { label: 'Offline', items: ['General Trade', 'Modern Trade', 'EBO & Pop-ups', 'Institutional Sales', 'Export'] },
        ],
      },
      {
        tier: 'Intelligence Layer',
        description: 'How you measure, predict, and improve',
        groups: [
          { label: 'Analytics', items: ['Unit Economics Dashboard', 'LTV Modelling', 'Cohort Analysis', 'Channel Attribution', 'Inventory Forecasting'] },
          { label: 'Operations', items: ['3PL Management', 'Returns Reduction', 'Cash Flow Planning', 'COGS Optimisation', 'Vendor Management'] },
        ],
      },
    ],
  },
  verticals: {
    eyebrow: 'Consumer Sub-Verticals',
    heading: [{ text: 'Who we work with ' }, { text: 'in D2C and Consumer.', className: 'text-brand' }],
    items: [
      { name: 'Food & Beverage', desc: 'Health foods, snacking, beverages, and functional nutrition brands scaling from DTC to modern trade.', photo: { src: '/images/photos/d2c-food.webp', position: '50% 35%' } },
      { name: 'Personal Care & Beauty', desc: 'Skincare, haircare, cosmetics and wellness brands navigating the shift from D2C launch to omnichannel scale.', photo: { src: '/images/photos/d2c-beauty.webp', position: '50% 35%' } },
      { name: 'Fashion & Apparel', desc: 'Apparel and accessories brands managing inventory complexity, sizing, and the returns problem at scale.', photo: { src: '/images/photos/d2c-fashion.webp', position: '50% 35%' } },
      { name: 'Home & Living', desc: 'Home decor, kitchenware, and lifestyle brands building repeat purchase in a low-frequency category.', photo: { src: '/images/photos/d2c-home.webp', position: '50% 35%' } },
      { name: 'Health & Supplements', desc: 'Nutraceuticals, supplements, devices operating in a regulated, trust-sensitive category.', photo: { src: '/images/photos/d2c-supplements.webp', position: '50% 35%' } },
      { name: 'Pet Care', desc: "India's fastest-growing consumer category: pet food, accessories, and services brands scaling on strong repeat economics.", photo: { src: '/images/photos/d2c-pet-care.webp', position: '50% 35%' } },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have been inside consumer brands, ' }, { text: 'not just advised them.', className: 'text-brand' }],
    people: [
      {
        name: 'Priyabrata Padhi',
        role: 'D2C & Consumer Lead',
        bg: 'ex-Heineken India, ex-ITC, ex-Britannia',
        depth: "Deep operator experience across FMCG and D2C, with a track record of building brand equity, distribution networks, and scalable unit economics at some of India's most recognised consumer companies.",
        slug: 'priyabrata-padhi',
        image: '/team/priyabrata-padhi-v3.webp',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Building a ' }, { text: 'consumer brand?', className: 'text-brand' }],
    body: 'Whether you are trying to fix your unit economics, crack your first offline channel, or build the retention engine that gets you to Series A, start here.',
  },
};

const HEALTHCARE: SectorPageData = {
  id: 'healthcare',
  name: 'Healthcare',
  sector: 'HealthTech & Clinical Tools',
  hero: {
    eyebrow: 'Sector · Healthcare',
    headline: [
      { text: 'Healthcare technology in India is not a product problem. ' },
      { text: 'It is a deployment problem.', className: 'text-brand' },
    ],
    body: 'Most HealthTech companies have working technology. The ones that scale are the ones that figure out hospital procurement, clinical workflow integration, and the path from pilot to standardised product before they run out of runway.',
    photo: SECTOR_PHOTOS.healthcare,
  },
  quotes: {
    eyebrow: 'What Clients Come to Us For',
    heading: [{ text: 'Founder quotes we hear ' }, { text: 'every week.', className: 'text-brand' }],
    items: [
      '"We have 15 hospital clients but every deployment is custom. We can\'t standardise without losing deals."',
      '"We\'re growing ARR but professional services are eating 60% of revenue. We need to productise."',
      '"We need to expand from metros to Tier 2 cities but the procurement dynamics are completely different."',
      '"Clinical validation worked in 2 hospitals. Getting peer-reviewed and nationally recognised is the next gate."',
    ],
  },
  walls: {
    eyebrow: 'Where Founders Get Stuck',
    heading: [{ text: 'The three walls ' }, { text: 'every HealthTech founder hits.', className: 'text-brand' }],
    items: [
      {
        title: 'The Hospital Procurement Maze',
        body: 'Selling to hospitals in India is not a sales problem. It is a stakeholder mapping problem. Clinical champions, IT committees, finance approvals, and administrator sign-offs all move at different speeds and have different objections. Founders who treat it as a product demo cycle lose every time.',
        steps: [
          { name: 'Clinical champions', icon: Stethoscope },
          { name: 'IT committees', icon: Monitor },
          { name: 'Finance approvals', icon: Wallet },
          { name: 'Administrator sign-off', icon: BadgeCheck },
        ],
      },
      {
        title: 'Every Deployment Is Custom',
        body: 'If your implementation team is spending more time customising than delivering, your product is not ready to scale. The most common HealthTech failure mode is professional services eating margins while the core product stays in permanent beta. Productisation is not optional -- it is the path to profitability.',
        steps: [
          { name: 'Customising', icon: Wrench },
          { name: 'Professional services', icon: Users },
          { name: 'Permanent beta', icon: FlaskConical },
          { name: 'Productisation', icon: Package },
        ],
      },
      {
        title: 'Clinical Validation vs Commercial Validation',
        body: 'A study in two hospitals is not clinical validation at scale. Payers, policy makers, and large hospital networks need peer-reviewed evidence, real-world outcome data, and regulatory alignment. Founders who skip this step hit a ceiling at 10 to 15 customers and cannot break through.',
        steps: [
          { name: 'Two-hospital study', icon: Hospital },
          { name: 'Peer-reviewed evidence', icon: BookOpen },
          { name: 'Real-world outcome data', icon: Activity },
          { name: 'Regulatory alignment', icon: ShieldCheck },
        ],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'What we do ' }, { text: 'in Healthcare.', className: 'text-brand' }],
    items: ['Clinical product validation and standardisation', 'B2B hospital sales and procurement GTM', 'Tier 2 and Tier 3 market expansion'],
  },
  stack: {
    eyebrow: 'Sector Architecture',
    heading: [{ text: 'The full ' }, { text: 'healthcare capability stack.', className: 'text-brand' }],
    intro: 'Five layers. Every capability mapped. Select a layer to explore what sits inside it and where the complexity lives.',
    layers: [
      {
        tier: 'Patient Layer',
        description: 'Who you serve and how they access care',
        groups: [
          { label: 'Patient Segments', items: ['Outpatients', 'Inpatients', 'Chronic Disease', 'Preventive Care', 'Mental Health', 'Maternal Health'] },
          { label: 'Access Points', items: ['Hospital', 'Clinic', 'Telemedicine', 'Home Care', 'Pharmacy', 'Community Health Worker'] },
        ],
      },
      {
        tier: 'Clinical Layer',
        description: 'How care is delivered and documented',
        groups: [
          { label: 'Clinical Workflows', items: ['Diagnosis & Assessment', 'Treatment Planning', 'Prescription Management', 'Clinical Notes', 'Lab & Imaging Orders'] },
          { label: 'Data & Records', items: ['Electronic Health Records', 'Patient History', 'ABDM Integration', 'Clinical Decision Support', 'Outcome Tracking'] },
        ],
      },
      {
        tier: 'Operations Layer',
        description: 'How the facility runs day to day',
        groups: [
          { label: 'Facility Management', items: ['Appointment Scheduling', 'Bed Management', 'OT Scheduling', 'Staff Rostering', 'Asset Tracking'] },
          { label: 'Revenue Cycle', items: ['Billing & Claims', 'Insurance & TPA', 'Collections', 'Pharmacy Management', 'Inventory & Procurement'] },
        ],
      },
      {
        tier: 'Intelligence Layer',
        description: 'How you analyse outcomes and improve care',
        groups: [
          { label: 'Analytics', items: ['Clinical Outcomes', 'Operational Efficiency', 'Revenue Analytics', 'Population Health', 'Readmission Tracking'] },
          { label: 'AI & Automation', items: ['Diagnostic AI', 'Predictive Risk', 'NLP for Clinical Notes', 'Workflow Automation', 'Fraud Detection'] },
        ],
      },
      {
        tier: 'Compliance Layer',
        description: 'How you stay regulated and trusted',
        groups: [
          { label: 'Regulatory', items: ['CDSCO Compliance', 'NABH Standards', 'DPDP Act', 'Drug & Cosmetics Act', 'Clinical Trial Regulations'] },
          { label: 'Quality', items: ['Clinical Audit', 'Incident Management', 'Patient Safety', 'Accreditation Management'] },
        ],
      },
    ],
  },
  verticals: {
    eyebrow: 'HealthTech Sub-Verticals',
    heading: [{ text: 'Who we work with ' }, { text: 'in Healthcare.', className: 'text-brand' }],
    items: [
      { name: 'Clinical SaaS', desc: 'EMR, HIS, and workflow software for hospitals and clinics, built for Indian clinical environments.', photo: { src: '/images/photos/healthcare-clinical-saas.webp', position: '50% 35%' } },
      { name: 'Diagnostics & Imaging', desc: 'Pathology platforms, radiology AI, and diagnostic networks scaling beyond metro markets.', photo: { src: '/images/photos/healthcare-diagnostics.webp', position: '50% 35%' } },
      { name: 'Telemedicine & Remote Care', desc: 'Digital consultation platforms navigating the path from urban adoption to Tier 2 and rural penetration.', photo: { src: '/images/photos/healthcare-telemedicine.webp', position: '50% 35%' } },
      { name: 'Mental Health', desc: "Digital mental health platforms addressing India's massive therapist gap with scalable, compliant delivery models.", photo: { src: '/images/photos/healthcare-mental-health.webp', position: '50% 35%' } },
      { name: 'MedTech & Devices', desc: 'Medical device startups navigating CDSCO regulation, hospital procurement, and clinical evidence requirements.', photo: { src: '/images/photos/healthcare-medtech.webp', position: '50% 35%' } },
      { name: 'Public Health & Government', desc: 'HealthTech companies building for government health programmes, ABDM integration, and population-scale interventions.', photo: { src: '/images/photos/healthcare-public-health.webp', position: '50% 35%' } },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have been inside Healthcare, ' }, { text: 'not just advised it.', className: 'text-brand' }],
    people: [
      {
        name: 'Dr Rachit Negi',
        role: 'Global Health & Government Partnerships',
        bg: 'ex-Operation Smile, ex-World Bank, ex-PATH',
        depth: 'Deep expertise in global health systems, government programme design, and scaling clinical interventions across public and private sectors.',
        slug: 'dr-rachit-negi',
        image: '/team/dr-rachit-negi-v3.webp',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Building in ' }, { text: 'Healthcare?', className: 'text-brand' }],
    body: 'Whether you are navigating hospital procurement for the first time, trying to crack clinical validation, or scaling past the pilot stage -- start here.',
  },
};

// The sectors still waiting for their full blueprint: the hero, then the "Coming soon" note as the closing enquiry.
// The close for a sector page without its own closing copy, from the Sectors page's close in the content refresh.
const workWithUs = (sector: string) =>
  ({
    eyebrow: 'Work With Us',
    heading: [{ text: 'Building in ' }, { text: `${sector}?`, className: 'text-brand' }],
    body: 'Tell us what is blocking growth. We will match you with the partner who has solved it before.',
  }) satisfies SectorPageData['close'];

const MEDIA: SectorPageData = {
  id: 'media',
  name: 'Media',
  sector: 'Broadcasting, OTT, Digital Media & Gaming',
  hero: {
    eyebrow: 'Sector · Media',
    headline: [{ text: 'You have built the audience. ' }, { text: 'Now build the revenue engine.', className: 'text-brand' }],
    body: 'Media founders in India know how to grow reach. The ones who scale are the ones who figure out monetisation, B2B licensing, and AI-native content operations before their burn catches up with them.',
    photo: SECTOR_PHOTOS.media,
  },
  close: workWithUs('Media'),
};

const EDUCATION: SectorPageData = {
  id: 'education',
  name: 'Education',
  sector: 'EdTech & Workforce Development',
  hero: {
    eyebrow: 'Sector · Education',
    headline: [{ text: 'You have learners. ' }, { text: 'Employers do not recognise your outcomes yet.', className: 'text-brand' }],
    body: 'The EdTech gold rush left a graveyard of consumer apps with great content and poor outcomes. The real opportunity now is in institutional transformation, employer-linked skilling, and credentialing that actually moves the needle.',
    photo: SECTOR_PHOTOS.education,
  },
  close: workWithUs('Education'),
};

// The ten verticals added by the content refresh, on the standard sector page: the opening is the sector's hook from
// the draft (its first sentence, then the rest in orange), with the sector and its leads underneath.
const splitHook = (hook: string): TextPart[] => {
  const [first, ...rest] = hook.split(/(?<=[.?])\s/);
  return rest.length ? [{ text: `${first} ` }, { text: rest.join(' '), className: 'text-brand' }] : [{ text: first }];
};
const NEW_SECTORS: Record<string, SectorPageData> = Object.fromEntries(
  sectors
    .filter((sector) => sector.isNew)
    .map((sector) => [
      sector.id,
      {
        id: sector.id,
        name: sector.name,
        sector: sector.sector,
        hero: {
          eyebrow: `Sector · ${sector.name}`,
          headline: splitHook(sector.problem),
          body: `${sector.sector}. Led by ${leadNames(sector)}.`,
          photo: SECTOR_PHOTOS[sector.id],
          cta: 'Start the conversation',
        },
        close: workWithUs(sector.name),
      } satisfies SectorPageData,
    ]),
);

export const SECTOR_PAGES: Record<string, SectorPageData> = typesetAll({
  ...NEW_SECTORS,
  bfsi: BFSI,
  d2c: D2C,
  healthcare: HEALTHCARE,
  media: MEDIA,
  education: EDUCATION,
});
