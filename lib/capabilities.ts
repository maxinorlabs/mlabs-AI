// The capabilities as shown on the Capabilities page, with their descriptions, deliverables and leads. Deliverables and
// leads follow the Website Content Refresh draft (17 Nov 2026), which is still under partner review.
// Shared by the Capabilities page and the Home page's capability explorer.

export const capabilities = [
  // ── Build ──
  {
    number: '01',
    group: 'build',
    category: 'AI & Technology',
    title: 'AI & Tech',
    path: '/capabilities/ai-tech',
    description:
      'From architecture to working system. No pilots that never ship. No tech debt that kills scale.',
    deliverables: [
      'AI product design and rapid MVP builds',
      'Agentic AI, workflow automation and multi-agent systems, including a 19-agent system now in production',
      'Model fine-tuning, evaluation and deployment',
      'HIPAA- and DPDP-compliant platforms for health and other regulated sectors',
      'Platform modernisation at the scale of millions of users, with SRE and FinOps built in',
      'Engineering teams built from zero for greenfield ventures',
    ],
    operatorBg: 'AI & Technology lead',
    operatorLinks: [
      { name: 'Alok Kumar', slug: 'alok-kumar' },
      { name: 'Soham Mondal', slug: 'soham-mondal' },
    ],
  },
  {
    number: '02',
    group: 'build',
    category: 'Product & Design',
    title: 'Product & Design',
    path: '/capabilities/product-research',
    description:
      'From signal to shipped product. Strategy, research, design, and product development run by an operator who has built and shipped products at scale, not just advised on them.',
    deliverables: [
      'Product strategy and roadmap',
      'Customer-journey design that turns early ideas into sellable products',
      'User research and usability testing',
      'UX/UI and design systems, including offline-first, Bharat-first apps',
      'From prototype to shipped release',
    ],
    operatorBg: 'Product & Design lead',
    operatorLinks: [
      { name: 'Amar Daing', slug: 'amar-daing' },
      { name: 'Soham Mondal', slug: 'soham-mondal' },
    ],
  },
  {
    number: '03',
    group: 'build',
    category: 'Brand & Marketing',
    title: 'Brand & Marketing',
    path: '/capabilities/brand-marketing',
    description:
      'From positioning to performance. Brand identity, consumer marketing, and D2C growth run by operators who have built category-defining consumer brands.',
    deliverables: [
      'Brand positioning, portfolio architecture and new-product development',
      'Consumer insights, media planning and sponsorships',
      'D2C performance marketing: social, SEO, PPC and influencer',
      'Launch execution and community-led growth',
    ],
    operatorBg: 'Consumer Marketing lead',
    operatorLinks: [
      { name: 'Priyabrata Padhi', slug: 'priyabrata-padhi' },
      { name: 'Aditi Agrawal', slug: 'aditi-agrawal' },
    ],
  },
  // ── Scale ──
  {
    number: '04',
    group: 'scale',
    category: 'Growth',
    title: 'Growth: GTM, Sales & Partnerships',
    path: '/capabilities/growth-revenue',
    description:
      'From pipeline to market leadership. GTM strategy, sales execution, and partnership development run by operators who have owned the revenue number.',
    deliverables: [
      'Go-to-market strategy and channel build-out',
      'Partner ecosystems and alliances with global brands',
      'Sales playbooks, pipeline management and revenue operations (RevOps)',
      'AOP planning, forecasting and performance governance',
      'Pricing architecture and margin expansion',
    ],
    operatorBg: 'Growth & Revenue',
    operatorLinks: [
      { name: 'Alok Lall', slug: 'alok-lall' },
      { name: 'Zubair Patel', slug: 'zubair-patel' },
    ],
  },
  {
    number: '05',
    group: 'scale',
    category: 'Operations & CX',
    title: 'Operations & Customer Experience',
    path: '/capabilities/operations',
    description:
      'From supply chain to business process. Operations execution from operators who have run the full stack — physical, financial, and digital — inside real businesses at scale.',
    deliverables: [
      'Supply chain, warehousing, logistics and fulfilment',
      'Omnichannel transition and distributor operations',
      'Customer-service set-up: workflows, SOPs and service standards',
      'BPO and contact-centre operations',
      'Business process design',
    ],
    operatorBg: 'Operations',
    operatorLinks: [
      { name: 'Samir Gupta', slug: 'samir-gupta' },
      { name: 'Zubair Patel', slug: 'zubair-patel' },
      { name: 'Puneet Kolthe', slug: 'puneet-kolthe' },
    ],
  },
  {
    number: '06',
    group: 'scale',
    category: 'Finance & Accounting',
    title: 'Finance & Accounting',
    path: '/capabilities/finance-accounting',
    description:
      'From bookkeeping to board-ready reporting. Financial infrastructure, modelling, and compliance run by operators who have closed books and closed rounds.',
    deliverables: [
      'Financial modelling and MIS reporting',
      'Accounting systems and bookkeeping infrastructure',
      'Fundraising process and data room management',
      'Statutory compliance and audit readiness',
      'Cash flow planning and working capital management',
    ],
    operatorBg: 'Finance & Accounting',
    operatorLinks: [
      { name: 'Maxinor Team', slug: null },
    ],
  },
  // ── Invest ──
  {
    number: '07',
    group: 'invest',
    category: 'Venture Capital',
    title: 'Venture Capital',
    path: '/capabilities/venture-capital',
    description:
      'From cheque to compounding outcome. Operator-validated capital deployment, milestone-linked structuring, and continued execution support after the term sheet.',
    deliverables: [
      'Operator-led deal sourcing and due diligence',
      'Milestone-linked capital structuring',
      'Post-investment operator support and portfolio governance',
      'Co-investment and syndicate access',
    ],
    operatorBg: 'Venture Capital',
    operatorLinks: [
      { name: 'Samir Gupta', slug: 'samir-gupta' },
    ],
  },
  {
    number: '08',
    group: 'invest',
    category: 'M&A',
    title: 'M&A',
    path: '/capabilities/mergers-acquisitions',
    description:
      'From term sheet to close. M&A advisory, valuation, and integration run by operators who have sat on both sides of the table.',
    deliverables: [
      'Buy-side and sell-side advisory',
      'Valuation, deal structuring and term-sheet negotiation',
      'Due-diligence coordination',
      'Post-merger integration planning',
    ],
    operatorBg: 'M&A',
    operatorLinks: [
      { name: 'Manik Sood', slug: 'manik-sood' },
      { name: 'Alok Lall', slug: 'alok-lall' },
    ],
  },
  // ── Added to Scale and Invest by the November 2026 content refresh ──
  {
    number: '09',
    group: 'scale',
    category: 'People & Org Building',
    title: 'People & Org',
    path: '/capabilities/talent-culture',
    description:
      'Scaling a company is ultimately about talent architecture and the growth and retention of people. Most founders realise this a year later than they should.',
    deliverables: [
      'Founding-team and leadership hiring',
      'Org design for every growth stage',
      'HR policies, performance and culture systems',
      'Large-scale frontline hiring for operations-heavy businesses',
    ],
    operatorBg: 'People, Org & Culture lead',
    operatorLinks: [
      { name: 'Parool Duggal', slug: 'parool-duggal' },
    ],
  },
  {
    number: '10',
    group: 'invest',
    category: 'Legal & Compliance',
    title: 'Legal & Compliance',
    path: '/capabilities/legal',
    description:
      "Founder agreements to regulatory navigation. Legal execution from an operator who has been inside India's high-growth businesses — delivered through Maxinor, not referred away.",
    deliverables: [
      'Contract structuring and commercial negotiation',
      'Regulatory and licensing strategy, including India market entry',
      'Data privacy: GDPR and DPDP',
      'IP protection and dispute resolution',
    ],
    operatorBg: 'Leadership capability across companies and sectors',
    operatorLinks: [
      { name: 'Manik Sood', slug: 'manik-sood' },
    ],
  },
];
