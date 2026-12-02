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
import type { SecondDesign } from './SecondSection';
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
  /** The design of the section after the opening (the founder quotes, or what we fix); an inbox by default. */
  second?: SecondDesign;
  /** `cta` is the main button's label; it defaults to "Talk to the team". `note` is the small trust line under the body. */
  hero: { eyebrow: string; headline: TextPart[]; body: string; photo: Photo; cta?: string; note?: string };
  // A sector whose full blueprint isn't ready leaves out everything between the hero and the close.
  quotes?: { eyebrow: string; heading: TextPart[]; items: string[] };
  walls?: { eyebrow: string; heading: TextPart[]; items: { title: string; body: string; steps: Card[] }[] };
  /** An item is a short line, or a title with a sentence on what the work covers. */
  engage?: { eyebrow: string; heading: TextPart[]; items: (string | { title: string; body: string })[] };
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
    /** Show `people` as written here instead of the sector's leads from lib/sectors.ts. */
    own?: boolean;
    people: { name: string; role: string; bg: string; depth: string; slug: string; image: string }[];
  };
  // The old closing button's "Start the conversation" is carried by the enquiry form's own heading.
  /** `note` is the small line under the body, such as a disclaimer. */
  close: { eyebrow: string; heading: TextPart[]; body: string; note?: string };
};

const BFSI: SectorPageData = {
  id: 'bfsi',
  name: 'BFSI',
  sector: 'Banking, Financial Services & Insurance',
  second: 'stage',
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
      { name: 'Lending', desc: 'NBFC, P2P, BNPL, embedded credit. Risk model design, portfolio calibration, regulatory licensing.', photo: { src: '/images/photos/bfsi-lending-tech.webp', position: '50% 30%' } },
      { name: 'Payments', desc: 'UPI products, payment gateways, wallet infrastructure, merchant acquiring.', photo: { src: '/images/photos/bfsi-payments-tech.webp', position: '50% 35%' } },
      { name: 'Insurtech', desc: 'Digital distribution, claims automation, embedded insurance, IRDAI compliance architecture.', photo: { src: '/images/photos/bfsi-insurtech-tech.webp', position: '50% 25%' } },
      { name: 'Wealthtech', desc: 'Demat, investment platforms, robo-advisory, SEBI-registered product architecture.', photo: { src: '/images/photos/bfsi-wealthtech-tech.webp', position: '50% 25%' } },
      { name: 'Embedded Finance', desc: 'Banking-as-a-service, credit-in-checkout, embedded accounts for non-financial platforms.', photo: { src: '/images/photos/bfsi-embedded-finance-tech.webp', position: '50% 25%' } },
      { name: 'Core Banking SaaS', desc: 'B2B technology for banks and NBFCs: CBS modernisation, API banking, digital transformation.', photo: { src: '/images/photos/bfsi-core-banking-tech.webp', position: '50% 45%' } },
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
  second: 'inbox',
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
      { name: 'Food & Beverage', desc: 'Health foods, snacking, beverages, and functional nutrition brands scaling from DTC to modern trade.', photo: { src: '/images/photos/d2c-food-tech.webp', position: '50% 35%' } },
      { name: 'Personal Care & Beauty', desc: 'Skincare, haircare, cosmetics and wellness brands navigating the shift from D2C launch to omnichannel scale.', photo: { src: '/images/photos/d2c-beauty-tech.webp', position: '50% 35%' } },
      { name: 'Fashion & Apparel', desc: 'Apparel and accessories brands managing inventory complexity, sizing, and the returns problem at scale.', photo: { src: '/images/photos/d2c-fashion-tech.webp', position: '50% 35%' } },
      { name: 'Home & Living', desc: 'Home decor, kitchenware, and lifestyle brands building repeat purchase in a low-frequency category.', photo: { src: '/images/photos/d2c-home-tech.webp', position: '50% 35%' } },
      { name: 'Health & Supplements', desc: 'Nutraceuticals, supplements, devices operating in a regulated, trust-sensitive category.', photo: { src: '/images/photos/d2c-supplements-tech.webp', position: '50% 35%' } },
      { name: 'Pet Care', desc: "India's fastest-growing consumer category: pet food, accessories, and services brands scaling on strong repeat economics.", photo: { src: '/images/photos/d2c-pet-care-tech.webp', position: '50% 35%' } },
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
  // Shilpa's revised healthcare copy of 1 December 2026, word for word.
  second: 'split',
  hero: {
    eyebrow: 'Sector · Healthcare',
    headline: [
      { text: 'Healthcare technology in India is not a product problem. ' },
      { text: 'It is a deployment problem.', className: 'text-brand' },
    ],
    body: 'Most HealthTech companies have technology that works. The ones that scale earn the trust of clinicians, fit into real hospital workflows, meet regulatory and patient-data requirements, and turn successful pilots into a standard product — before they run out of runway.',
    note: 'Built for how Indian healthcare actually works — hospitals, nursing homes, diagnostic chains, insurers and public health programmes.',
    photo: SECTOR_PHOTOS.healthcare,
  },
  quotes: {
    eyebrow: 'What Clients Come to Us For',
    heading: [{ text: 'What HealthTech founders tell us ' }, { text: 'every week.', className: 'text-brand' }],
    items: [
      '"We have 15 hospital clients but every deployment is custom. We can\'t standardise without losing deals."',
      '"We\'re growing ARR but professional services are eating 60% of revenue. We need to productise."',
      '"We need to expand from metros to Tier 2 cities but the procurement dynamics are completely different."',
      '"Clinical validation worked in 2 hospitals. Getting peer-reviewed and nationally recognised is the next gate."',
      '"Doctors loved the demo. Six months after go-live, almost nobody on the ward is using it."',
      '"The hospital network won\'t sign until we show ABDM integration and a clear patient-data consent process."',
    ],
  },
  walls: {
    eyebrow: 'Where Founders Get Stuck',
    heading: [{ text: 'The five walls ' }, { text: 'every HealthTech founder hits.', className: 'text-brand' }],
    items: [
      {
        title: 'The Hospital Procurement Maze',
        body: 'Selling to hospitals in India is not a sales problem. It is a stakeholder problem. Department heads and medical superintendents, nursing leadership, IT and biomedical engineering, finance and purchase committees — and, in government hospitals, formal tenders — all move at different speeds. Each has its own objections: patient safety, fit with the existing HIS, cost per bed, vendor risk. Founders who treat it as a demo cycle stay stuck at the pilot stage.',
        steps: [
          { name: 'Medical superintendents', icon: Stethoscope },
          { name: 'IT and biomedical', icon: Monitor },
          { name: 'Purchase committees', icon: Wallet },
          { name: 'Formal tenders', icon: ClipboardList },
        ],
      },
      {
        title: "Clinicians Don't Adopt What Slows Them Down",
        body: 'In a busy OPD or ward, any tool that adds clicks or duplicates paperwork is dropped within weeks — however good the demo was. Lasting adoption comes from mapping the workflow on the floor, training doctors, nurses and residents, and proving what clinicians care about: time saved, fewer errors and better patient outcomes.',
        steps: [
          { name: 'Workflow on the floor', icon: Network },
          { name: 'Training doctors and nurses', icon: Users },
          { name: 'Time saved', icon: Zap },
          { name: 'Better patient outcomes', icon: Activity },
        ],
      },
      {
        title: 'Every Deployment Is Custom',
        body: 'If your implementation team spends more time customising than delivering, your product is not ready to scale. The most common HealthTech failure is professional services eating margins while the core product stays in permanent beta. The fix is a configurable core, standard integrations with common HIS, LIS and PACS systems, and interoperability standards such as HL7 FHIR. Productisation is not optional — it is the path to profitability.',
        steps: [
          { name: 'Customising', icon: Wrench },
          { name: 'Permanent beta', icon: FlaskConical },
          { name: 'Standard integrations', icon: Plug },
          { name: 'Productisation', icon: Package },
        ],
      },
      {
        title: 'Clinical Evidence vs Commercial Proof',
        body: 'A study in two hospitals is not clinical evidence at scale. Insurers, policymakers, large hospital networks and medical societies look for peer-reviewed evidence, proper ethics approvals, real-world outcome data and a clear health-economic case — what it saves, per patient or per outcome. Founders who skip this step hit a ceiling at 10 to 15 customers and cannot break through.',
        steps: [
          { name: 'Study in two hospitals', icon: Hospital },
          { name: 'Peer-reviewed evidence', icon: BookOpen },
          { name: 'Real-world outcome data', icon: Activity },
          { name: 'Health-economic case', icon: Calculator },
        ],
      },
      {
        title: 'Regulation and Patient-Data Trust',
        body: "Many devices and diagnostic or treatment software products fall under CDSCO's Medical Device Rules. Patient data is governed by the Digital Personal Data Protection Act, 2023. Large buyers increasingly expect ABDM integration, and teleconsultation platforms must follow the Telemedicine Practice Guidelines. Left as late-stage paperwork, these stall deals. Built in early, they become a reason to buy.",
        steps: [
          { name: 'Medical Device Rules', icon: Scale },
          { name: 'Data Protection Act', icon: ShieldCheck },
          { name: 'ABDM integration', icon: Network },
          { name: 'Telemedicine guidelines', icon: Monitor },
        ],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'What we do ' }, { text: 'in Healthcare.', className: 'text-brand' }],
    items: [
      {
        title: 'Clinical product validation and standardisation',
        body: 'Defining the outcome measures that matter, shaping evidence plans, and turning custom builds into a configurable core product.',
      },
      {
        title: 'Hospital sales and procurement go-to-market',
        body: 'Stakeholder mapping, pricing models that fit how hospitals buy (per bed, per scan, per consult or subscription), and converting pilots into paid contracts.',
      },
      {
        title: 'Tier 2 and Tier 3 market expansion',
        body: 'Reaching nursing homes, mid-size hospitals and PM-JAY empanelled providers with the right channel partners, price points and local-language patient journeys.',
      },
      {
        title: 'Clinical workflow and adoption',
        body: 'On-the-floor workflow mapping, onboarding for doctors and nurses, and tracking real usage after go-live.',
      },
      {
        title: 'Regulatory and data readiness',
        body: 'Planning for CDSCO, DPDP, ABDM and NABH/NABL requirements alongside specialist regulatory and legal counsel.',
      },
    ],
  },
  stack: {
    eyebrow: 'Sector Architecture',
    heading: [{ text: 'The full ' }, { text: 'healthcare capability stack.', className: 'text-brand' }],
    intro: 'Five layers, from the patient to the regulator. Select a layer to explore what sits inside it and where the complexity lives.',
    layers: [
      {
        tier: 'Patient Layer',
        description: 'Who you serve and how they access care',
        groups: [
          { label: 'Patient Segments', items: ['Outpatients', 'Inpatients', 'Chronic Disease (NCDs)', 'Preventive Care', 'Mental Health', 'Maternal & Child Health'] },
          { label: 'Access Points', items: ['Hospital', 'Clinic & Nursing Home', 'Telemedicine', 'Home Care', 'Pharmacy', 'Community Health Worker (ASHA)'] },
        ],
      },
      {
        tier: 'Clinical Layer',
        description: 'How care is delivered, documented and decided',
        groups: [
          { label: 'Care Delivery', items: ['EMR & Clinical Documentation', 'Diagnostics & Lab (LIS)', 'Imaging & PACS', 'Nursing Workflows', 'Referral & Care Coordination'] },
          { label: 'Clinical Tools', items: ['Clinical Decision Support', 'ePrescribing & Medication Safety', 'Care Pathways & Protocols', 'Remote Patient Monitoring', 'Clinical Quality & Patient Safety'] },
        ],
      },
      {
        tier: 'Operations Layer',
        description: 'How the hospital runs and gets paid',
        groups: [
          { label: 'Patient Flow & Revenue', items: ['Registration & Scheduling', 'Bed & Capacity Management', 'Billing & Revenue Cycle', 'Insurance Claims & TPA', 'Patient Experience & Feedback'] },
          { label: 'Resources & Supply', items: ['Pharmacy & Inventory', 'Supply Chain & Procurement', 'Biomedical Equipment Management', 'Workforce & Rostering', 'Multi-site Hospital Operations'] },
        ],
      },
      {
        tier: 'Intelligence Layer',
        description: 'How health data becomes better decisions',
        groups: [
          { label: 'Clinical Intelligence', items: ['Imaging AI', 'Pathology AI', 'Predictive Risk Scoring', 'Clinical NLP', 'Real-world Evidence'] },
          { label: 'System Intelligence', items: ['Clinical & Operational Analytics', 'Operational Forecasting', 'Population Health Analytics', 'Outcomes & Quality Dashboards', 'Public Health Surveillance'] },
        ],
      },
      {
        tier: 'Compliance Layer',
        description: 'What you must get right to be trusted',
        groups: [
          { label: 'Regulation & Standards', items: ['CDSCO Medical Device & SaMD Rules', 'Telemedicine Practice Guidelines', 'Clinical Trials & Ethics (CTRI)', 'NABH Hospital Accreditation', 'NABL Lab Accreditation'] },
          { label: 'Data & Quality', items: ['DPDP Act Consent & Data Protection', 'ABDM Integration (ABHA, HFR, HPR)', 'Interoperability (HL7 FHIR, SNOMED CT)', 'Cybersecurity & Audit Trails'] },
        ],
      },
    ],
  },
  verticals: {
    eyebrow: 'HealthTech Sub-Verticals',
    heading: [{ text: 'Who we work with ' }, { text: 'in Healthcare.', className: 'text-brand' }],
    items: [
      { name: 'Clinical SaaS', desc: 'EMR, HIS, LIS and clinical workflow software for hospitals, nursing homes and clinics — built for high-volume OPDs, part-paper records and ABDM-ready interoperability.', photo: { src: '/images/photos/healthcare-clinical-saas-tech.webp', position: '50% 35%' } },
      { name: 'Diagnostics & Imaging', desc: 'Pathology platforms, radiology and imaging AI, and diagnostic chains scaling beyond the metros, where NABL quality, turnaround time and specialist shortages shape the opportunity.', photo: { src: '/images/photos/healthcare-diagnostics-tech.webp', position: '50% 35%' } },
      { name: 'Telemedicine & Remote Care', desc: 'Teleconsultation, remote monitoring and home-care platforms working within the Telemedicine Practice Guidelines, moving from urban adoption to Tier 2 and rural reach.', photo: { src: '/images/photos/healthcare-telemedicine-tech.webp', position: '50% 35%' } },
      { name: 'Mental Health', desc: 'Digital mental health platforms widening access in a country with far too few psychiatrists and psychologists — with evidence-based care models, crisis escalation pathways and privacy built in.', photo: { src: '/images/photos/healthcare-mental-health-tech.webp', position: '50% 35%' } },
      { name: 'MedTech & Devices', desc: 'Medical device and software-as-a-medical-device companies navigating CDSCO classification and licensing, hospital procurement, and the clinical evidence buyers ask for.', photo: { src: '/images/photos/healthcare-medtech-tech.webp', position: '50% 35%' } },
      { name: 'Public Health & Government', desc: 'Companies building for national and state health programmes, ABDM and PM-JAY integration, and population-scale interventions delivered with ASHAs and frontline health workers.', photo: { src: '/images/photos/healthcare-public-health-tech.webp', position: '50% 35%' } },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have been inside Healthcare, ' }, { text: 'not just advised it.', className: 'text-brand' }],
    // Shilpa's revised copy names Dr Rachit Negi alone, in her wording.
    own: true,
    people: [
      {
        name: 'Dr Rachit Negi',
        role: 'Global Health & Government Partnerships',
        bg: 'Ex-Operation Smile, ex-World Bank, ex-PATH',
        depth: 'Expertise in global health systems, government programme design, and scaling clinical interventions across the public and private sectors.',
        slug: 'dr-rachit-negi',
        image: '/team/dr-rachit-negi-v3.webp',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Building in ' }, { text: 'Healthcare?', className: 'text-brand' }],
    body: 'Whether you are mapping your first hospital procurement cycle, getting clinicians to use your product every day, building clinical evidence, preparing for CDSCO, DPDP or ABDM requirements, or scaling beyond the pilot stage — this is where to start.',
    note: 'Maxinor provides strategy and go-to-market advisory. Regulatory and legal matters are handled with qualified specialists.',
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
