// The fifteen sectors, shared by the Sectors page, the Home page's sector stories, the contact form and the T-shape
// strip. The wording is from the Website Content Refresh draft (17 Nov 2026, Shilpa Roy). It is still under partner
// review, so keep it word for word and swap in the final when it arrives. Never add figures.

export type SectorLead = { name: string; note?: string };

export type Sector = {
  id: string;
  number: string;
  /** Short name, as on the reel card ("BFSI"). */
  name: string;
  /** The label under the name ("Banking, Financial Services & Insurance"). */
  sector: string;
  /** Live sectors have their own page. The new verticals open as a story only. */
  standaloneUrl?: string;
  /** The hook. */
  problem: string;
  /** What we fix. */
  capabilities: string[];
  /** Proof from the partners' careers, where the draft gives one. */
  proof?: string;
  /**
   * The proof at a glance, for the sector page: each figure or name is lifted word for word from `proof` (or, where
   * the draft gives no proof, from the leads' notes). A value without a number shows as it is.
   */
  figures?: { value: string; label: string }[];
  /** Led by. */
  leads: SectorLead[];
  /** True for the ten verticals the refresh adds. */
  isNew?: boolean;
};

export const sectors: Sector[] = [
  {
    id: 'healthcare',
    number: '01',
    name: 'Healthcare',
    sector: 'HealthTech & Public Health',
    standaloneUrl: '/sectors/healthcare',
    problem: 'Hospital deployments eroding your margins? Government buyers asking for evidence first?',
    capabilities: [
      'Productise to cut professional-services cost per deployment',
      'Map NHM, state health and scheme buyers; become tender- and empanelment-ready',
      'Design pilots with baselines and outcome metrics that funders trust',
      'Position for co-funding from the World Bank, Global Fund, GAVI and CSR funders',
      'Build HIPAA-, DPDP- and ABDM-compliant, AI-native health platforms, and win government adoption for AI-led screening',
    ],
    leads: [
      {
        name: 'Dr Rachit Negi',
        note: "MPH, Johns Hopkins; former Public Health Expert on the World Bank's pandemic preparedness programme; ex-Operation Smile, PATH and AnginaX",
      },
      { name: 'Alok Kumar', note: 'building a live HIPAA-compliant data platform for a US healthcare startup' },
    ],
  },
  {
    id: 'd2c',
    number: '02',
    name: 'D2C',
    sector: 'Consumer Brands',
    standaloneUrl: '/sectors/d2c',
    problem: 'You have GMV. Contribution margin is the real problem.',
    capabilities: [
      'Lower CAC through a performance-marketing reset',
      'A retention and repeat-purchase engine',
      'Brand architecture, positioning and new-product development',
      'Omnichannel, offline and international expansion',
      'Private-label and B2B channels',
    ],
    leads: [
      { name: 'Priyabrata Padhi', note: 'ex-Heineken India, ITC, Britannia' },
      { name: 'Zubair Patel', note: 'built D2C fashion brand Big Hello from zero to one' },
      { name: 'Aditi Agrawal', note: 'founder, StickyPins performance marketing' },
      { name: 'Samir Gupta', note: 'co-founder and investor, D2C brand IZF' },
    ],
  },
  {
    id: 'bfsi',
    number: '03',
    name: 'BFSI',
    sector: 'Banking, Financial Services & Insurance',
    standaloneUrl: '/sectors/bfsi',
    problem: 'Your FinTech product is live. Compliance and scale are the next wall.',
    capabilities: [
      'Regulatory and licensing strategy for FinTech products',
      'Compliance, KYC and DPDP data-privacy readiness',
      'Embedded finance, buy-now-pay-later and supply-chain finance for B2B and MSME platforms',
      'Secure, scalable engineering for financial platforms',
    ],
    leads: [
      {
        name: 'Samir Gupta',
        note: "core founding member of SOLV, Standard Chartered's fintech venture, where he set up buy-now-pay-later and supply-chain finance",
      },
      { name: 'Manik Sood', note: 'former Head of Legal, Paytm E-Commerce' },
      { name: 'Alok Kumar', note: "built SOLV's engineering function; ex-Standard Chartered Bank and Fidelity Investments" },
    ],
  },
  {
    id: 'media',
    number: '04',
    name: 'Media',
    sector: 'Broadcasting, OTT, Digital Media & Gaming',
    standaloneUrl: '/sectors/media',
    problem: 'You have built an audience. You are not monetising it at the rate you should.',
    capabilities: [
      'B2B licensing and syndication revenue',
      'AI-native content operations that cut cost and scale output',
      'Platform modernisation for millions of concurrent users',
      'Engagement and monetisation for gaming and live, interactive formats',
      'Content rights, licensing contracts and data-privacy compliance',
    ],
    leads: [
      { name: 'Alok Kumar', note: 'former SVP Engineering, ZEE5: 200 engineers, 80M+ users, availability lifted to 99.5%' },
      { name: 'Manik Sood', note: 'former SVP Legal, ZEE5' },
      { name: 'Samir Gupta', note: 'former Chief Business Officer, Bzinga, a casual-gaming and auctions platform that raised US$3M' },
    ],
    figures: [
      { value: '80M+', label: 'users on ZEE5' },
      { value: '200', label: 'engineers led at ZEE5' },
      { value: '99.5%', label: 'availability, lifted at ZEE5' },
      { value: 'US$3M', label: 'raised by Bzinga, a casual-gaming and auctions platform' },
    ],
  },
  {
    id: 'education',
    number: '05',
    name: 'Education',
    sector: 'EdTech & Workforce Development',
    standaloneUrl: '/sectors/education',
    problem: "You have learners. Employers don't recognise your outcomes yet.",
    capabilities: [
      'Completion rates and learning outcomes',
      'Vernacular AI learning agents',
      'Products for first-time internet users across Tier 2 and Tier 3 Bharat',
      'Employer linkage, credentialing and B2B institutional sales',
    ],
    leads: [
      { name: 'Soham Mondal', note: "built Shikshasaathi, a Kannada-first learning agent; co-created IDEO's Digital Confidence framework" },
      {
        name: 'Amar Daing',
        note: 'built products for the Google and Tata Trusts Internet Saathi programme, which reached 30M+ women; former AVP, Imarticus Learning',
      },
    ],
    figures: [
      { value: '30M+', label: 'women reached by the Google and Tata Trusts Internet Saathi programme' },
      { value: 'Shikshasaathi', label: 'a Kannada-first learning agent, built' },
      { value: 'Imarticus', label: 'former AVP, Imarticus Learning' },
    ],
  },
  {
    id: 'retail-fashion',
    number: '06',
    name: 'Retail & Fashion',
    sector: 'Fashion, Beauty & Lifestyle Retail',
    standaloneUrl: '/sectors/retail-fashion',
    isNew: true,
    problem: 'Your stores are growing. Margins, assortment and private labels are not keeping pace.',
    capabilities: [
      'Category P&L, assortment and pricing frameworks',
      'Private-label and exclusive-brand portfolio build-out',
      'Omnichannel transition and supply-chain integration',
      'Annual operating plans (AOP) and performance governance for promoters and boards',
    ],
    proof:
      "Grew category revenue from ₹250 Cr to ₹1,500 Cr at Future Lifestyle Fashions; built 60+ private-label brands (about 25% of revenue) and delivered about 600 bps of margin expansion at Health & Glow; led Etam's India market entry; took a business online in 60 days, adding ₹100+ Cr.",
    leads: [{ name: 'Zubair Patel', note: '31 years; ex-Shoppers Stop, TCNS, Giordano, Future Group, Health & Glow' }],
    figures: [
      { value: '₹1,500 Cr', label: 'category revenue at Future Lifestyle Fashions, grown from ₹250 Cr' },
      { value: '60+', label: 'private-label brands at Health & Glow, about 25% of revenue' },
      { value: '~600 bps', label: 'margin expansion delivered at Health & Glow' },
      { value: '60 days', label: 'to take a business online, adding ₹100+ Cr' },
    ],
  },
  {
    id: 'fmcg',
    number: '07',
    name: 'FMCG, Food & Beverages',
    sector: 'FMCG, Foods, Beverages & Alcobev',
    standaloneUrl: '/sectors/fmcg',
    isNew: true,
    problem: 'A good product is not a brand. Distribution and shelf share decide who wins.',
    capabilities: [
      'Portfolio architecture and new-category entry',
      'Flavour, fragrance and packaging innovation',
      'Media strategy, sponsorships and experiential marketing',
      'Insight-led launches for national and global brands',
    ],
    proof:
      "Managed Britannia's TIGER brand; commercialised CHARMIS and SAVLON at ITC; led category and consumer insights at United Breweries; ran IPL, ISL, Champions League and Formula 1 programmes; launched Heineken 0.0 and adapted Amstel for Indian consumers.",
    leads: [{ name: 'Priyabrata Padhi', note: 'ex-ITC, Britannia, Heineken India' }],
    figures: [
      { value: 'TIGER', label: 'Britannia\'s brand, managed' },
      { value: 'CHARMIS & SAVLON', label: 'commercialised at ITC' },
      { value: 'Heineken 0.0', label: 'launched, and Amstel adapted for Indian consumers' },
      { value: 'IPL · ISL · F1', label: 'sponsorship programmes run' },
    ],
  },
  {
    id: 'b2b-commerce',
    number: '08',
    name: 'B2B Commerce',
    sector: 'MSME Marketplaces & B2B Platforms',
    standaloneUrl: '/sectors/b2b-commerce',
    isNew: true,
    problem: 'MSMEs have signed up. Getting them to transact every week is the hard part.',
    capabilities: [
      'Marketplace launch and city-by-city expansion',
      'Buyer and seller liquidity, and repeat ordering',
      'Embedded credit and buy-now-pay-later programmes',
      'Engineering teams built from zero for greenfield ventures',
    ],
    proof:
      "Our founding partner helped scale SOLV, Standard Chartered's B2B marketplace, to a US$260M+ GMV run-rate and built its logistics across six cities; our technology partner built its cloud, SRE and QA functions.",
    leads: [
      { name: 'Samir Gupta', note: 'core founding member, SOLV' },
      { name: 'Alok Kumar', note: "built SOLV's engineering function" },
    ],
    figures: [
      { value: 'US$260M+', label: 'GMV run-rate at SOLV, Standard Chartered\'s B2B marketplace' },
      { value: '6 cities', label: 'of logistics built for SOLV' },
    ],
  },
  {
    id: 'consumer-internet',
    number: '09',
    name: 'Consumer Internet',
    sector: 'Quick Commerce, Travel & Consumer Apps',
    standaloneUrl: '/sectors/consumer-internet',
    isNew: true,
    problem: 'Downloads are up. Retention and customer experience are where you are losing.',
    capabilities: [
      'Product discovery and customer-journey design',
      'CX operations, SOPs and service standards that hold as order volumes grow',
      'Go-to-market for high-frequency consumer and quick-commerce apps',
    ],
    proof:
      'Senior Product Manager at OYO, Product at Airtel, Director of CX at Blinkit and Head of CX at Dineout; led customer service at Heads Up For Tails.',
    leads: [
      { name: 'Amar Daing', note: 'Product & CX' },
      { name: 'Puneet Kolthe', note: 'Customer Service' },
    ],
    figures: [
      { value: 'OYO', label: 'Senior Product Manager' },
      { value: 'Blinkit', label: 'Director of CX' },
      { value: 'Dineout', label: 'Head of CX' },
      { value: 'Heads Up For Tails', label: 'led customer service' },
    ],
  },
  {
    id: 'enterprise-saas',
    number: '10',
    name: 'Enterprise SaaS',
    sector: 'B2B SaaS & SMB Tech',
    standaloneUrl: '/sectors/enterprise-saas',
    isNew: true,
    problem: 'Your product works. Selling it to enterprises and SMBs at scale does not, yet.',
    capabilities: [
      'Enterprise go-to-market, partner ecosystems and channel sales',
      'SMB SaaS packaging and pricing',
      'Agentic AI and automation inside your product',
      'Access to CXO and government stakeholders',
    ],
    proof:
      '25 years at Microsoft, rising to COO India & South Asia; led the Office Division business group, the services-partner ecosystem and customer success for top ITeS accounts; advises Digital CFO on its SMB SaaS growth.',
    leads: [
      { name: 'Alok Lall', note: 'former COO, Microsoft India & South Asia' },
      { name: 'Soham Mondal', note: 'Founding Partner, Triveous' },
    ],
    figures: [
      { value: '25 years', label: 'at Microsoft, rising to COO India & South Asia' },
      { value: 'Digital CFO', label: 'advised on its SMB SaaS growth' },
    ],
  },
  {
    id: 'tech-enabled-services',
    number: '11',
    name: 'Tech-enabled Services',
    sector: 'CX, BPO & Contact-Centre Businesses',
    standaloneUrl: '/sectors/tech-enabled-services',
    isNew: true,
    problem: 'Revenue scales with headcount. Margins do not.',
    capabilities: [
      'Service delivery, transitions and SOPs at scale',
      'Large-scale frontline hiring and retention',
      'AI and automation to lift output per agent',
    ],
    proof:
      'Won 25+ contracts of US$10M+ each and drove 10x revenue growth at Teleperformance India; nine years in HR at Teleperformance; 11 years running transitions and inbound operations at InTouch Solutions, then Qualtouch BPO.',
    leads: [{ name: 'Samir Gupta' }, { name: 'Puneet Kolthe' }, { name: 'Parool Duggal' }],
    figures: [
      { value: '25+', label: 'contracts of US$10M+ each, won at Teleperformance India' },
      { value: '10x', label: 'revenue growth at Teleperformance India' },
      { value: '9 years', label: 'in HR at Teleperformance' },
      { value: '11 years', label: 'running transitions and inbound operations at InTouch Solutions, then Qualtouch BPO' },
    ],
  },
  {
    id: 'public-sector',
    number: '12',
    name: 'Public Sector & Social Impact',
    sector: 'Government, Donor & CSR Programmes',
    standaloneUrl: '/sectors/public-sector',
    isNew: true,
    problem: 'Your solution works in a pilot. Scaling it through government and donors is a different game.',
    capabilities: [
      'Government go-to-market: the schemes, departments and decision-makers that buy',
      'State MoUs, tenders and empanelment',
      'Co-funding from the World Bank, Global Fund, GAVI, PATH, ADB and CSR funders',
      'Products for first-time internet users in Bharat-scale programmes and digital public infrastructure',
      'Impact measurement that funders trust',
    ],
    proof:
      "Public Health Expert on the World Bank's pandemic preparedness programme in India; led the JEET tuberculosis project across Uttarakhand and Assam; government partnerships for AI-led cardiovascular screening; products for the Google and Tata Trusts Internet Saathi digital-literacy programme; WHO's health-emergency readiness platform, built by Triveous.",
    leads: [
      { name: 'Dr Rachit Negi', note: 'Health' },
      { name: 'Amar Daing', note: 'Product & CX' },
      { name: 'Soham Mondal', note: 'Founding Partner, Triveous' },
    ],
    figures: [
      { value: 'World Bank', label: 'Public Health Expert on the pandemic preparedness programme in India' },
      { value: 'JEET', label: 'tuberculosis project led across Uttarakhand and Assam' },
      { value: 'Internet Saathi', label: 'products for the Google and Tata Trusts digital-literacy programme' },
      { value: 'WHO', label: 'health-emergency readiness platform, built by Triveous' },
    ],
  },
  {
    id: 'logistics',
    number: '13',
    name: 'Logistics & Supply Chain',
    sector: 'Logistics, Fulfilment & Distribution',
    standaloneUrl: '/sectors/logistics',
    isNew: true,
    problem: 'Orders are growing faster than your warehouses, riders and distributors can handle.',
    capabilities: [
      'Supply-chain design, warehousing and fulfilment',
      'Omnichannel inventory and distributor operations',
      'Large-scale frontline hiring and retention',
      'B2B ordering and city-by-city expansion',
    ],
    proof:
      "Took Future Lifestyle Fashions online in 60 days, adding ₹100+ Cr; HR leadership at Ecom Express; built SOLV's logistics and fulfilment across six cities.",
    leads: [
      { name: 'Zubair Patel', note: 'Retail' },
      { name: 'Samir Gupta', note: 'Founder & Managing Partner' },
      { name: 'Parool Duggal', note: 'HR & Org Development' },
    ],
    figures: [
      { value: '60 days', label: 'to take Future Lifestyle Fashions online, adding ₹100+ Cr' },
      { value: '6 cities', label: 'of SOLV\'s logistics and fulfilment, built' },
      { value: 'Ecom Express', label: 'HR leadership' },
    ],
  },
  {
    id: 'travel-hospitality',
    number: '14',
    name: 'Travel & Hospitality',
    sector: 'Hotels, Travel & Aviation Tech',
    standaloneUrl: '/sectors/travel-hospitality',
    isNew: true,
    problem: 'Bookings come in. Repeat guests and consistent service do not.',
    capabilities: [
      'Booking and guest-journey product design',
      'CX operations and service standards across properties',
      'Mobile and backend builds on tight launch timelines',
    ],
    proof: "Senior Product Manager at OYO and Head of CX at Dineout; Triveous delivered Akasa Air's backend and mobile app.",
    leads: [
      { name: 'Amar Daing', note: 'Product & CX' },
      { name: 'Soham Mondal', note: 'Founding Partner, Triveous' },
    ],
    figures: [
      { value: 'OYO', label: 'Senior Product Manager' },
      { value: 'Dineout', label: 'Head of CX' },
      { value: 'Akasa Air', label: 'backend and mobile app, delivered by Triveous' },
    ],
  },
  {
    id: 'legaltech',
    number: '15',
    name: 'LegalTech & RegTech',
    sector: 'Legal, Compliance & Data-Privacy Tech',
    standaloneUrl: '/sectors/legaltech',
    isNew: true,
    problem: 'Every regulated startup needs compliance. Few products make it easy to buy.',
    capabilities: [
      'Product alignment with GDPR, DPDP and sector regulation',
      'AI for legal research, contracts and compliance workflows',
      'Contract and compliance tools productised for SMBs',
      'Enterprise sales to legal and compliance teams',
    ],
    proof:
      'Led legal at ZEE5, Paytm E-Commerce and HealthKart, and founded Law Grammar; closed deals with Google, Microsoft and Flipkart; Triveous builds AI applications for law.',
    leads: [
      { name: 'Manik Sood', note: 'Legal' },
      { name: 'Soham Mondal', note: 'Founding Partner, Triveous' },
    ],
    figures: [
      { value: 'ZEE5 · Paytm · HealthKart', label: 'led legal' },
      { value: 'Law Grammar', label: 'founded' },
      { value: 'Google · Microsoft · Flipkart', label: 'deals closed' },
    ],
  },
];

/** The leads' names as one line: "Samir Gupta, Manik Sood and Alok Kumar". */
export function leadNames(sector: Sector) {
  const names = sector.leads.map((lead) => lead.name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
}

// A photo for each sector. Pexels (free to use under the Pexels licence), except BFSI and Media, which are
// AI-generated (see docs/home-redesign.md). They show the sector, not our clients or team, so captions must never
// present the people in them as either.
// PENDING: the ten new verticals borrow a related photo until their own are picked from a contact sheet. The ones
// marked `stand-in` are placeholders only.
export const SECTOR_PHOTOS: Record<string, { src: string; position?: string }> = {
  healthcare: { src: '/images/photos/healthcare.webp', position: '64% 40%' },
  d2c: { src: '/images/photos/d2c-founder.webp', position: '50% 45%' },
  bfsi: { src: '/images/photos/bfsi-bank.webp', position: '50% 38%' },
  media: { src: '/images/photos/media-broadcast.webp', position: '62% 22%' },
  education: { src: '/images/photos/education.webp', position: '55% 40%' },
  'retail-fashion': { src: '/images/photos/d2c-fashion.webp', position: '50% 40%' }, // stand-in
  fmcg: { src: '/images/photos/d2c-food.webp', position: '50% 40%' }, // stand-in
  'b2b-commerce': { src: '/images/photos/scale-store.webp', position: '50% 40%' }, // stand-in
  'consumer-internet': { src: '/images/photos/bfsi-payments.webp', position: '50% 40%' }, // stand-in
  'enterprise-saas': { src: '/images/photos/build-team.webp', position: '50% 40%' }, // stand-in
  'tech-enabled-services': { src: '/images/photos/entry-free-partnership.webp', position: '50% 40%' }, // stand-in
  'public-sector': { src: '/images/photos/healthcare-public-health.webp', position: '50% 40%' }, // stand-in
  logistics: { src: '/images/photos/d2c-fashion.webp', position: '30% 50%' }, // stand-in
  'travel-hospitality': { src: '/images/photos/invest-city.webp', position: '50% 40%' }, // stand-in
  legaltech: { src: '/images/photos/entry-free-discovery.webp', position: '50% 40%' }, // stand-in
};

// Every sector is live since the content refresh. Kept for the older Home experiments that still import it.
export const COMING_SOON: string[] = [];
