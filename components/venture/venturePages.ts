import type { Heading, Plan } from '@/components/inner/InnerSections';
import type { Route } from '@/components/page/Paper';
import type { TextPart } from '@/components/motion/RevealText';
import type { CapitalStagesData } from './CapitalStages';
import { typesetAll } from '@/lib/typeset';

// The words of the three route pages, Venture Build, Scale and Invest, exactly as on the live site. Only the design
// around them is new.

export type VenturePageData = {
  route: Route;
  name: string;
  hero: {
    eyebrow: string;
    headline: TextPart[];
    body: string;
    chips: string[];
    primary: string;
    secondary: { label: string; href: string };
  };
  pains: Heading & { items: { title: string; body: string }[] };
  /** Invest only: how capital follows execution, as three stages pinned while the page scrolls. */
  stages?: CapitalStagesData;
  /** The capabilities on this route, keyed by their page, each with the live page's own title and list. */
  engines: Heading & { items: { href: string; title: string; items: string[] }[] };
  /** How the work runs: Build's phases along a course, or the ways in as the stack of photo cards. */
  process:
    | (Heading & { kind: 'course'; steps: { phase: string; timeline: string; detail: string }[] })
    | (Heading & { kind: 'plans'; items: Plan[] });
  faq: Heading & { items: { q: string; a: string }[] };
  close: Heading & { body: string };
};

const BUILD: VenturePageData = {
  route: 'Build',
  name: 'Venture Build',
  hero: {
    eyebrow: 'Venture Build',
    headline: [{ text: "We don't just back founders. " }, { text: 'We build companies with them.', className: 'text-brand' }],
    body: "Maxinor's Venture Build engine co-creates AI-native startups from validated white spaces. We bring the operators, the technology infrastructure, and the market expertise. You bring the domain insight and founder commitment.",
    chips: ['AI-Native', '90 Days to Launch', 'Operator Co-Creation'],
    primary: 'Start a conversation',
    secondary: { label: 'See how we scale', href: '/scale' },
  },
  pains: {
    eyebrow: 'The Problem We Solve',
    heading: [{ text: 'Most startups fail before they ' }, { text: 'find their model.', className: 'text-brand' }],
    items: [
      {
        title: 'The Blank Page Problem',
        body: 'Most founders have conviction but no structure. Without a validated business model, customer discovery framework, and product scope, the first 6 months are wasted on building the wrong thing.',
      },
      {
        title: 'The Co-Founder Gap',
        body: 'Solo founders need technical or commercial co-founders. Finding and evaluating them alone is slow, expensive, and high-risk without a framework.',
      },
      {
        title: 'The GTM Graveyard',
        body: 'Building the product is the easy part. Most early-stage startups die because they cannot crack their first 100 customers. GTM is not a phase after launch - it is built in from day one.',
      },
    ],
  },
  engines: {
    eyebrow: 'What We Cover',
    heading: [{ text: 'Three engines. ' }, { text: 'One integrated build.', className: 'text-brand' }],
    items: [
      {
        href: '/capabilities/ai-tech',
        title: 'AI & Tech',
        items: [
          'AI product architecture and MVP build',
          'Agentic automation and workflow AI',
          'Data platform and AI infrastructure buildout',
          'Tech architecture built for scale from day one',
          'DevOps, cloud, and full-stack engineering',
        ],
      },
      {
        href: '/capabilities/product-research',
        title: 'Product & Design',
        items: [
          'Market sizing and opportunity validation',
          'Customer discovery and ICP definition',
          'UX/UI design and design systems',
          'MVP scoping and prioritisation',
          'Product development from prototype to shipped release',
        ],
      },
      {
        href: '/capabilities/brand-marketing',
        title: 'Brand & Marketing',
        items: [
          'Brand positioning and identity development',
          'First customer acquisition playbook',
          'D2C performance marketing and CAC optimisation',
          'Launch strategy and competitive positioning',
          'Community and content-led growth',
        ],
      },
    ],
  },
  process: {
    kind: 'course',
    eyebrow: 'The Build Process',
    heading: [{ text: 'From white space to ' }, { text: 'working business.', className: 'text-brand' }],
    steps: [
      { phase: 'Discovery', timeline: 'Week 1-2', detail: 'Market and customer research, opportunity sizing, initial business model.' },
      { phase: 'Validate', timeline: 'Week 2-4', detail: 'Customer interviews, prototype testing, pivot or proceed decision.' },
      { phase: 'Build', timeline: 'Month 2-3', detail: 'Product development, brand, and GTM infrastructure.' },
      { phase: 'Launch', timeline: 'Month 3', detail: 'First customer acquisition, channel testing, revenue model validation.' },
      { phase: 'Scale', timeline: 'Month 4+', detail: 'Handover to Venture Scale or independent operation.' },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Everything you ' }, { text: 'need to know.', className: 'text-brand' }],
    items: [
      {
        q: 'Who is Venture Build for?',
        a: 'Founders with a validated white space or early prototype who need an execution partner to build fast. Also corporates wanting to spin out a new venture, and domain experts who want to build an AI-native company in their field.',
      },
      {
        q: 'How is this different from an accelerator?',
        a: 'Accelerators give you a programme and a network. We give you an operator who works with you daily, builds with you, and is accountable to the same outcomes you are. There is no cohort, no demo day, and no generic curriculum.',
      },
      {
        q: 'What does Maxinor get from Venture Build?',
        a: 'We take a small equity stake aligned to the build milestones, similar to a co-founder arrangement. The exact structure depends on how much of the build Maxinor contributes.',
      },
      {
        q: 'Do I need to have a product already?',
        a: 'No. Many Venture Build engagements start from a validated market insight or an early customer conversation. We help you build the product and the business model together.',
      },
      {
        q: 'Can Venture Build lead to Venture Scale?',
        a: 'Yes. Most companies that go through Venture Build transition into Venture Scale at the growth stage. The operator relationship deepens as the company scales.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'Have a white space? ' }, { text: 'Let us build it with you.', className: 'text-brand' }],
    body: 'The conversation starts with an operator, not a pitch deck. Tell us about the opportunity and we will tell you if Venture Build is the right fit.',
  },
};

const SCALE: VenturePageData = {
  route: 'Scale',
  name: 'Venture Scale',
  hero: {
    eyebrow: 'Venture Scale',
    headline: [{ text: 'Your startup has traction. ' }, { text: 'Now it needs operators.', className: 'text-brand' }],
    body: 'Maxinor embeds experienced operators into your founding team to execute growth, fix operations, and systematically build the business towards Series A. Not advisory. Not consulting. Embedded execution with skin in the game.',
    chips: ['Embedded Operators', '₹1 Cr–₹20 Cr ARR', 'Series A Preparation'],
    primary: 'Start with a Discovery Sprint',
    secondary: { label: 'See Venture Build', href: '/build' },
  },
  pains: {
    eyebrow: 'Who This Is For',
    heading: [{ text: 'You have product-market fit. ' }, { text: 'The machine is missing.', className: 'text-brand' }],
    items: [
      {
        title: 'The Founder Bottleneck',
        body: 'Every decision passes through you. Sales closes when you are in the room. Product moves when you push. This was fine at 10 people. At 30, it is the ceiling. Scaling requires systems, not more founder hours.',
      },
      {
        title: 'Revenue Without Repeatability',
        body: 'You have customers. But the path to acquiring the next 100 looks exactly like the path to the first 10. No playbook, no pipeline system, no qualification framework. You are growing but you cannot tell anyone how.',
      },
      {
        title: 'The Series A Gap',
        body: 'Investors are interested but the data room is not ready, the unit economics are not clean, and the operating model does not look like a company that can absorb ₹5 Cr and deploy it efficiently. The gap between traction and Series A readiness is almost always an execution gap, not a product gap.',
      },
    ],
  },
  engines: {
    eyebrow: 'Operator Engines',
    heading: [{ text: 'Three operator engines. ' }, { text: 'One system.', className: 'text-brand' }],
    items: [
      {
        href: '/capabilities/growth-revenue',
        title: 'Growth (GTM, Sales & Partnerships)',
        items: [
          'GTM strategy and channel buildout',
          'Sales playbook and pipeline execution',
          'Partnership and business development strategy',
          'Pricing architecture and unit economics',
          'Revenue operations, forecasting and retention',
        ],
      },
      {
        href: '/capabilities/operations',
        title: 'Supply Chain & Operations',
        items: [
          'End-to-end supply chain design and management',
          'Vendor sourcing, warehousing, logistics and fulfilment',
          'Offline distributor and channel operations',
          'Business process design and standardisation',
          'Reporting infrastructure and dashboards',
        ],
      },
      {
        href: '/capabilities/finance-accounting',
        title: 'Finance & Accounting',
        items: [
          'Financial modelling and MIS reporting',
          'Accounting systems and bookkeeping infrastructure',
          'Fundraising process and data room management',
          'Statutory compliance and audit readiness',
          'Cash flow planning and working capital management',
        ],
      },
    ],
  },
  process: {
    kind: 'plans',
    eyebrow: 'Engagement Models',
    heading: [{ text: 'Three ways ' }, { text: 'to engage.', className: 'text-brand' }],
    // The same three ways in as the Home page, with the same photos.
    items: [
      {
        name: 'Discovery',
        meta: '30 DAYS',
        description:
          'Fixed scope. Fixed cost. A root cause diagnosis, capability gap mapping, and a 90-day execution roadmap. The right start if you need clarity before committing.',
        photo: { src: '/images/photos/entry-free-discovery.webp', position: '46% 45%' },
      },
      {
        name: 'Partnership',
        meta: 'EMBEDDED OR FRACTIONAL',
        description:
          'Co-aligned functional execution, integrated P&L ownership, and full operator bench access to build and scale a capability you own. The right model for ventures ready for full or fractional operator execution, not just advice.',
        photo: { src: '/images/photos/entry-free-partnership.webp', position: '58% 30%' },
      },
      {
        name: 'AI Capability Centre',
        meta: 'ON REQUIREMENT',
        description:
          'AI capabilities, without building it yourself. We design, staff, and run it end-to-end, spanning AI product and engineering, agentic automation and workflow design, data infrastructure and AI operations, and systems and intelligence.',
        photo: { src: '/images/photos/entry-free-ai.webp', position: '50% 45%' },
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Frequently asked ' }, { text: 'questions.', className: 'text-brand' }],
    items: [
      {
        q: 'What stage does Venture Scale work best?',
        a: 'Seed to pre-Series A. Typically startups between ₹1 Cr–₹20 Cr ARR who have product-market fit but have hit the ceiling of founder-led execution.',
      },
      {
        q: 'How is this different from hiring a COO or VP?',
        a: 'A hired VP takes 3 months to onboard and 6 months to be productive. A Maxinor operator is productive on day one. They also bring cross-domain operator network, institutional playbooks, and direct accountability to milestones that a new hire does not have.',
      },
      {
        q: 'What does the operator actually do day to day?',
        a: 'They run a function. They attend your leadership meetings, manage your teams, own your KPIs, and build the systems. It looks like having a senior executive, not a consultant.',
      },
      {
        q: 'Do we need to give equity?',
        a: 'The Partnership model involves a small equity stake aligned to execution milestones. Discovery is fee-based with no equity.',
      },
      {
        q: 'How do we know if Venture Scale is working?',
        a: 'We set measurable milestones at the start of every engagement. If we do not hit them, we diagnose why and adjust. Operators are accountable to outcomes, not hours.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'Start with a 30-day ' }, { text: 'Discovery Sprint.', className: 'text-brand' }],
    body: 'Most Venture Scale engagements begin with a Discovery Sprint -- a focused 30-day diagnosis that maps your constraints, identifies your highest-leverage opportunities, and produces a 90-day operator-led execution plan.',
  },
};

const INVEST: VenturePageData = {
  route: 'Invest',
  name: 'Venture Invest',
  hero: {
    eyebrow: 'Venture Invest',
    headline: [{ text: 'Deal flow where we already know ' }, { text: 'the business works.', className: 'text-brand' }],
    body: 'Maxinor deploys capital and structures transactions with something most deal flow does not have: an operator already inside the business. Venture Capital and M&A, backed by evidence, not just conviction.',
    chips: ['Operator-Validated', 'Co-Investment Access', 'M&A Advisory'],
    primary: 'Join our investor network',
    secondary: { label: 'See Venture Scale', href: '/scale' },
  },
  pains: {
    eyebrow: 'The Problem',
    heading: [{ text: 'Why most capital decisions are ' }, { text: 'flying blind.', className: 'text-brand' }],
    items: [
      {
        title: 'The Information Asymmetry Problem',
        body: 'You see a 20-slide deck and a 30-minute pitch. The founder has been living in the business for two years. Without an operator inside the business before the term sheet, capital allocation is a bet on conviction, not evidence.',
      },
      {
        title: 'The Post-Investment Execution Gap',
        body: 'Capital is easy. Execution after capital is where most early-stage investments fail. Investors find out 18 months later when the runway is gone and the business has not moved.',
      },
      {
        title: 'The Deal Quality Problem',
        body: 'Whether it is a fresh investment or an acquisition, finding counterparties with real traction, real teams, and real operator depth is the hardest part -- and the part most diligence processes get wrong.',
      },
    ],
  },
  // New on 29 Nov 2026, from the hero, the Venture Capital capability and this page's questions. The stage titles,
  // the eyebrow and the end of the third line still need Shilpa's sign-off.
  stages: {
    eyebrow: 'Evidence, not conviction',
    heading: [{ text: 'Capital that follows ' }, { text: 'execution.', className: 'text-brand' }],
    intro: 'A traditional VC evaluates from the outside. We evaluate from the inside.',
    items: [
      {
        label: 'Before the term sheet',
        title: 'Operator-validated diligence',
        body: 'Maxinor deploys capital with something most deal flow does not have: an operator already inside the business.',
      },
      {
        label: 'At the term sheet',
        title: 'Milestone-linked capital',
        body: 'We set measurable milestones at the start of every engagement. If we do not hit them, we diagnose why and adjust.',
      },
      {
        label: 'After the term sheet',
        title: 'Post-investment operator support',
        body: 'Capital is easy. Execution after capital is where most early-stage investments fail, so the operator stays in.',
      },
    ],
  },
  engines: {
    eyebrow: 'What You Get',
    heading: [{ text: 'Two engines. ' }, { text: 'One accountable team.', className: 'text-brand' }],
    items: [
      {
        href: '/capabilities/venture-capital',
        title: 'Venture Capital',
        items: [
          'Operator-validated deal sourcing and diligence',
          'Milestone-linked capital structuring',
          'Post-investment operator support',
          'Portfolio governance and reporting',
          'Co-investment and syndicate access',
          'Follow-on strategy',
        ],
      },
      {
        href: '/capabilities/mergers-acquisitions',
        title: 'M&A',
        items: [
          'Buy-side and sell-side advisory',
          'Valuation and deal structuring',
          'Term sheet review and negotiation',
          'Due diligence coordination',
          'Post-merger integration planning',
          'Cap table and governance structuring',
        ],
      },
    ],
  },
  process: {
    kind: 'plans',
    eyebrow: 'Engagement Models',
    heading: [{ text: 'Three ways to work with us ' }, { text: 'on capital.', className: 'text-brand' }],
    // Stand-in photos until the Invest set is made.
    items: [
      {
        name: 'LP in the Maxinor Fund',
        meta: 'Fund lifecycle',
        description:
          'Participate in our core vehicle investing in pre-seed and seed stage startups across our portfolio. Quarterly reporting and annual LP meeting.',
        photo: { src: '/images/photos/invest-city.webp', position: '50% 55%' },
      },
      {
        name: 'Syndicate and Co-Investment',
        meta: 'Per deal',
        description:
          'Direct co-invest alongside Maxinor in specific high-conviction deals. All co-invest opportunities are operator-validated and IC-approved before reaching the syndicate.',
        photo: { src: '/images/photos/entry-free-partnership.webp', position: '58% 30%' },
      },
      {
        name: 'M&A Advisory',
        meta: '3-9 months',
        description:
          'Buy-side or sell-side advisory for founders and corporates navigating a transaction -- from valuation through to post-merger integration.',
        photo: { src: '/images/photos/bfsi-bank.webp', position: '50% 60%' },
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Frequently asked ' }, { text: 'questions.', className: 'text-brand' }],
    items: [
      {
        q: 'Is this Maxinor investing its own capital, or advising others who invest?',
        a: 'Both. Maxinor deploys capital directly into ventures we have operated inside, and we structure co-investment and syndicate opportunities for external investors who want the same operator-validated diligence.',
      },
      {
        q: 'How is this different from a traditional VC fund?',
        a: 'A traditional VC evaluates from the outside. We evaluate from the inside -- an operator has already been embedded in the business before the investment decision is made.',
      },
      {
        q: 'Do you also advise on M&A transactions?',
        a: 'Yes. Buy-side and sell-side advisory, valuation, term sheet negotiation, and post-merger integration -- run by operators who have sat on both sides of the table.',
      },
      {
        q: 'What stage and sectors do you focus on?',
        a: 'Primarily pre-seed to Series A for venture capital, across D2C, Media, Healthcare, Education and BFSI -- sectors where our operators have genuine domain depth. M&A engagements span a wider range of stages.',
      },
      {
        q: 'What is the typical holding period for investments?',
        a: 'We target exits in 4 to 7 years. Portfolio companies are typically preparing for Series A within 18 months of our investment and subsequent rounds within 3 to 4 years.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'The deal flow you have been looking for is ' }, { text: 'inside the business, not on the pitch deck.', className: 'text-brand' }],
    body: 'Tell us about your investment mandate or transaction. We will tell you if there is a fit.',
  },
};

export const VENTURE_PAGES: Record<string, VenturePageData> = typesetAll({ build: BUILD, scale: SCALE, invest: INVEST });
