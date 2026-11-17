// The capability pages' content, one entry per capability, rendered by CapabilityPage. The wording is the approved
// copy from each capability's original page, moved over by script: keep it word for word. Only the orange accent in
// each heading was chosen here. The hero's flip book is the capability's Home
// tile (STEPS in components/home/capabilitySteps.tsx), so it is not repeated here.

import { FileText, Gauge, Handshake, Network, Scale, Search, ShieldCheck, Users } from 'lucide-react';
import type { Card } from '@/components/home/capabilitySteps';
import type { Heading, Layer, Person } from '@/components/inner/InnerSections';
import type { TextPart } from '@/components/motion/RevealText';
import { typesetAll } from '@/lib/typeset';

export type CapabilityPageData = {
  /** The capability's path, which also keys its Home tile and flip book. */
  path: string;
  /** Short name, as on the Home tile. */
  name: string;
  /** For a capability that has no Home tile: its tile line and flip book, from its own deliverables. */
  tagline?: string;
  steps?: Card[];
  hero: { eyebrow: string; headline: TextPart[]; body: string };
  pains: Heading & { items: { title: string; body: string }[] };
  stack: Heading & { intro?: string; layers: Layer[] };
  engage: Heading & { items: { title: string; body: string }[] };
  /** Named operators, or `team`: a paragraph about the Maxinor team when no one operator leads the work. */
  operators: Heading & { people?: Person[]; team?: string };
  faq: Heading & { items: { q: string; a: string }[] };
  close: Heading & { body: string; note?: string };
};

const AI_TECH: CapabilityPageData = {
  path: '/capabilities/ai-tech',
  name: 'AI & Tech',
  hero: {
    eyebrow: 'Capability · AI and Tech',
    headline: [{ text: 'Most AI pilots never ship. ' }, { text: 'Ours do.', className: 'text-brand' }],
    body: 'Every business in 2026 has an AI strategy. Very few have an AI system producing a real outcome. Maxinor AI operators embed inside your team, build AI that ships, and stay accountable to business outcomes -- not dashboards.',
  },
  pains: {
    eyebrow: 'Where AI and Tech Founders Get Stuck',
    heading: [{ text: 'Three patterns that keep AI ' }, { text: 'stuck at pilot stage.', className: 'text-brand' }],
    items: [
      {
        title: 'The Pilot That Never Ships',
        body: 'Most businesses have done an AI pilot. Most are still running 12 months later, producing dashboards nobody uses. The gap is always the same: AI built without understanding the workflow, evaluated on the wrong metrics.',
      },
      {
        title: 'Tech Debt That Caps Scale',
        body: "Architecture decisions that seemed fine at one revenue level become ceilings at the next. Monoliths that can't be broken apart. Founders who ignore this hit a wall -- not because the market dried up, but because the system can't handle the growth.",
      },
      {
        title: "Scale Breaks Yesterday's System",
        body: "A system built for ₹10 Cr of volume doesn't handle ₹80 Cr automatically. The fix requires an operator who has seen this pattern before and knows which architectural calls to make at which scale point.",
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'AI and tech capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Intelligence Layer',
        description: 'How you build and deploy AI that produces real outcomes',
        groups: [{ label: 'AI Systems', items: ['LLM Integration', 'RAG', 'Agentic Workflows', 'Fine-tuning and Evaluation', 'Computer Vision', 'NLP'] }],
      },
      {
        tier: 'Data Layer',
        description: 'The foundation every AI system depends on',
        groups: [{ label: 'Data Infrastructure', items: ['Data Platform Design', 'ETL Pipelines', 'Data Warehouse', 'Feature Engineering', 'BI and Analytics'] }],
      },
      {
        tier: 'Infrastructure Layer',
        description: 'How you build and run systems that scale',
        groups: [{ label: 'Engineering', items: ['Cloud Architecture', 'DevOps/CI-CD', 'API Design', 'Security and Compliance', 'Full-Stack Engineering'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'What we actually ' }, { text: 'build with you.', className: 'text-brand' }],
    items: [
      {
        title: 'AI Product Build and MVP',
        body: 'From architecture to working system. We design, build, and deploy AI products -- not proofs of concept. The output is a system running in production.',
      },
      {
        title: 'Agentic Automation',
        body: 'Agentic systems that automate multi-step workflows and compound over time -- reliable, auditable, built around your real business processes.',
      },
      {
        title: 'Tech Architecture and Debt Remediation',
        body: 'Architecture review, bottleneck identification, and a phased remediation plan that lets you grow without bringing down the house.',
      },
      {
        title: 'Data Platform and AI Infrastructure',
        body: 'Building the data foundation that every AI system depends on -- pipelines, warehouses, feature engineering, and the observability layer that keeps it running.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'An operator who has built and shipped AI, ' }, { text: 'not just advised on it.', className: 'text-brand' }],
    people: [
      {
        name: 'Alok Kumar',
        role: 'Partner, AI and Tech',
        bg: 'ex-Zee, ex-StanChart, ex-Fidelity, ex-Oracle',
        depth: 'Technology and AI operator spanning enterprise software, global financial services, and large-scale media. Alok brings the judgment to know which AI system to build, how to architect for scale, and how to get from lab to production with real business impact.',
        slug: 'alok-kumar',
        image: '/team/alok-kumar-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Questions founders ' }, { text: 'usually ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Where does AI use-case selection happen, here or in Product & Design?',
        a: "Product & Design scopes which use cases to build based on business outcomes. AI & Tech builds and ships the system once that decision is made. If you're not sure which AI problems are worth solving first, start with Product & Design.",
      },
      {
        q: 'We are not a tech company. Can Maxinor still help?',
        a: 'Yes. Most AI engagements are with non-tech founders who need AI built into their business without building an internal team. We bring the technical capability. You bring the domain knowledge.',
      },
      {
        q: 'How is this different from an AI agency?',
        a: 'Agencies build what you specify. Our operator diagnoses what you actually need, builds it, and stays accountable to business outcomes -- not deliverables.',
      },
      {
        q: 'What AI tools and models do you work with?',
        a: 'Model-agnostic. OpenAI, Anthropic, Google, and open-source, depending on use case, cost, and compliance requirements. We also build fine-tuned models where the use case justifies it.',
      },
      {
        q: 'How long from architecture to working system?',
        a: 'Typically 60-90 days for a first production deployment. Complex agentic systems take longer. We set realistic timelines at the start and hold to them.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to ship AI that ' }, { text: 'moves the number?', className: 'text-brand' }],
    body: "Whether you're stuck at pilot stage, hitting a tech scaling wall, or need a senior operator to make the architectural calls -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const PRODUCT_RESEARCH: CapabilityPageData = {
  path: '/capabilities/product-research',
  name: 'Product & Design',
  hero: {
    eyebrow: 'Capability · Product & Design',
    headline: [{ text: 'Most products fail ' }, { text: 'between the decision and the build.', className: 'text-brand' }],
    body: "Knowing what to build is half the job. Designing it well and shipping it without losing the original intent is the other half, and it's where most teams lose momentum. Maxinor Product & Design operators embed inside your team across the full arc: discovery, strategy, design, and the build itself.",
  },
  pains: {
    eyebrow: 'Where Product Stalls',
    heading: [{ text: 'Three patterns that stall ' }, { text: 'product growth.', className: 'text-brand' }],
    items: [
      {
        title: 'Building Without Signal',
        body: 'Most founders know what their best customers say. Very few know what their churned customers decided. Features get built for the loudest voice in the room, not the behaviour pattern that moves retention.',
      },
      {
        title: 'The Gap Between Decision and Delivery',
        body: 'A roadmap decision is not a shipped product. Most teams lose fidelity between what was decided and what actually ships. Design gets rushed, scope creeps, and the product that launches is a compromise nobody signed off on.',
      },
      {
        title: 'Untested Market Assumptions',
        body: 'Most product strategies rest on assumptions that were never tested. By the time they prove wrong, the product is two years into the wrong direction, and the market position has gone to competitors who moved on better information.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'product and design capability stack.', className: 'text-brand' }],
    intro: 'Four layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Research Layer',
        description: 'The signal every product decision depends on',
        groups: [{ label: 'Discovery', items: ['User Research', 'Customer Interviews', 'Jobs-to-be-Done', 'Usability Testing', 'Market Research', 'TAM Sizing', 'Competitive Intelligence'] }],
      },
      {
        tier: 'Strategy Layer',
        description: 'The decisions that shape what gets built and how it functions',
        groups: [{ label: 'Product & Design Strategy', items: ['UX Strategy', 'Roadmap Design', 'Prioritisation Frameworks', 'Opportunity Sizing', 'North Star Metric'] }],
      },
      {
        tier: 'Design and Build Layer',
        description: 'Turning a validated decision into a real, usable product',
        groups: [{ label: 'Design and Development', items: ['UX Design', 'UI Design and Design Systems', 'Prototyping', 'Accessibility (WCAG 2.2 AA)', 'Product Development and Release Management'] }],
      },
      {
        tier: 'Product Operations Layer',
        description: 'The infrastructure that makes product work ship and stick',
        groups: [{ label: 'Product Ops', items: ['Sprint Design', 'Backlog Governance', 'Stakeholder Alignment', 'Product Analytics'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Five engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'Product Strategy and Roadmap',
        body: 'We audit your current product direction, identify misalignment with user behaviour or market reality, and build a prioritised product and design roadmap with clear ownership.',
      },
      {
        title: 'UX Strategy and Design',
        body: 'We map your user journeys, identify the most impactful UX/UI improvements, and design intuitive interfaces before a single line of code is written.',
      },
      {
        title: 'User and Market Research',
        body: 'Customer interviews, usability testing, and jobs-to-be-done analysis, paired with market sizing and competitive intelligence, the evidence base for every decision that follows.',
      },
      {
        title: 'Product Design and Development',
        body: 'Comprehensive UX/UI design, scalable design systems, and high-fidelity prototyping, carried through to a shipped, working product. The same team that designs it is accountable for what actually ships.',
      },
      {
        title: 'Product Operations Build',
        body: 'The operating cadence that keeps a product team focused: sprint structure, backlog governance, and stakeholder alignment.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'An operator who has built, designed, and shipped products, ' }, { text: 'not just managed them.', className: 'text-brand' }],
    people: [
      {
        name: 'Amar Daing',
        role: 'Partner, Product & Design',
        bg: 'ex-Google x Tata Trusts, ex-OYO, ex-Grofers',
        depth: "Product and design operator with experience building and scaling consumer and B2B platforms across India. At OYO, operated at the intersection of product and growth. At Google x Tata Trusts, designed product for the next billion users. At Grofers and Dineout, owned CX end-to-end. For design-system-heavy or visual-design-intensive engagements, Amar draws on Maxinor's design network to extend delivery bandwidth.",
        slug: 'amar-daing',
        image: '/team/amar-daing-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Do you only advise on product, or do you actually build and design it?',
        a: 'We do both. Discovery and strategy set the direction; our Design and Build layer takes it through UX/UI design and into a shipped product. The same operator is accountable end to end, not a handoff between strategy and execution.',
      },
      {
        q: 'We already have a product team. How does this work?',
        a: 'Our operator works alongside your team. Most engagements start by diagnosing where the current process breaks: discovery, design, or execution, and rebuilding from there.',
      },
      {
        q: 'How does UX Strategy differ from the AI & Tech capability?',
        a: 'Product & Design scopes what to build and how it looks, including the design work to make it usable. AI & Tech builds and ships the underlying AI system. The two work in sequence.',
      },
      {
        q: 'What if we need heavy visual design or a full design system?',
        a: 'We deliver this directly for most engagements. For design-system-heavy or brand-identity-intensive work beyond our standing bandwidth, we bring in vetted design partners from our network, accountability stays with Maxinor.',
      },
      {
        q: 'Is this only for tech companies?',
        a: "No. Product thinking applies to any business with a customer experience to design. We've applied this to consumer brands, service businesses, and SaaS equally.",
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to go from signal to ' }, { text: 'shipped product?', className: 'text-brand' }],
    body: "Whether you're scoping a new product direction, need it designed and built, or identifying which AI use cases to build first, start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team, fully documented, fully owned by you.',
  },
};

const BRAND_MARKETING: CapabilityPageData = {
  path: '/capabilities/brand-marketing',
  name: 'Brand & Marketing',
  hero: {
    eyebrow: 'Capability · Brand & Marketing',
    headline: [{ text: 'A generic brand is a discount. ' }, { text: 'A real position is a moat.', className: 'text-brand' }],
    body: 'Most consumer brands look, sound, and market like their competitors. Maxinor Brand & Marketing operators build the position, the identity, and the performance engine that make a brand impossible to copy.',
  },
  pains: {
    eyebrow: 'Where Brands Get Stuck',
    heading: [{ text: 'Three patterns that keep ' }, { text: 'brands generic.', className: 'text-brand' }],
    items: [
      {
        title: 'Brand Without a Point of View',
        body: 'Most brands look like their competitors because they were built by copying the category, not by defining a position. A brand with no distinct point of view competes on price. A brand with a real position compounds.',
      },
      {
        title: 'Performance Marketing Without a Brand Behind It',
        body: 'Performance marketing without brand equity is a treadmill -- CAC keeps climbing because every rupee has to work alone. A brand that customers already trust converts cheaper and retains longer.',
      },
      {
        title: 'Content Volume Without a Content Strategy',
        body: 'Posting more content is not a strategy. Most consumer brands are producing content nobody remembers because there is no positioning, no narrative, and no system behind what gets made.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'brand and marketing capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Brand Layer',
        description: 'The identity and position the business is built on',
        groups: [{ label: 'Identity', items: ['Brand Positioning', 'Visual Identity', 'Brand Architecture', 'Tone of Voice', 'Naming'] }],
      },
      {
        tier: 'Marketing Layer',
        description: 'How the brand reaches and converts customers',
        groups: [{ label: 'Consumer Marketing', items: ['D2C Performance Marketing', 'Content & Community', 'Influencer & Creator Strategy', 'Launch Strategy', 'Competitive Positioning'] }],
      },
      {
        tier: 'Growth Layer',
        description: 'How marketing compounds into repeatable growth',
        groups: [{ label: 'Performance', items: ['CAC Optimisation', 'Channel Mix Strategy', 'Creative Testing', 'Attribution & Analytics', 'Retention Marketing'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'Brand Positioning and Identity',
        body: 'We define the position, build the visual identity, and set the narrative -- the foundation every marketing decision after this depends on.',
      },
      {
        title: 'D2C Performance Marketing',
        body: 'Full-funnel performance marketing buildout -- channel strategy, creative testing, and CAC optimisation run with operator precision, not spray-and-pray.',
      },
      {
        title: 'Content and Community Strategy',
        body: 'An editorial system and community strategy built around the brand position -- not random content produced to fill a calendar.',
      },
      {
        title: 'Launch and Competitive Positioning',
        body: 'Go-to-market and competitive positioning for new products, categories, or markets -- sequenced for maximum first-mover advantage.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'An operator who has built category-defining consumer brands, ' }, { text: 'not just advised on them.', className: 'text-brand' }],
    people: [
      {
        name: 'Priyabrata Padhi',
        role: 'Partner, Brand & Marketing',
        bg: 'ex-Heineken India, ex-ITC, ex-Britannia',
        depth: 'Consumer goods and D2C operator with 15+ years of brand, channel, and distribution experience across FMCG and consumer companies. Priyabrata builds the brand and conversion infrastructure that turns awareness into revenue.',
        slug: 'priyabrata-padhi',
        image: '/team/priyabrata-padhi-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Do you only work with consumer and D2C brands?',
        a: 'Primarily, yes -- our operator depth is strongest in consumer, D2C, and media brand-building. We also support B2B brands on positioning and identity work.',
      },
      {
        q: 'How is this different from hiring a branding agency?',
        a: 'Agencies deliver a brand book and leave. Our operator stays embedded, connects the brand work to performance marketing and growth, and is accountable to business outcomes, not just deliverables.',
      },
      {
        q: 'We already have a brand. Can you still help?',
        a: 'Yes. Most engagements start with a brand audit -- what is working, what is generic, and where the position needs sharpening -- before any new campaign work begins.',
      },
      {
        q: 'How does this connect to the Growth capability?',
        a: 'Brand & Marketing builds the identity and creative engine. Growth (GTM, Sales & Partnerships) builds the pipeline and channel infrastructure. The two work together on any consumer-facing engagement.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to build a brand ' }, { text: 'that compounds?', className: 'text-brand' }],
    body: "Whether you're defining your position for the first time, fixing a CAC problem, or building the content engine that carries the brand -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const GROWTH_REVENUE: CapabilityPageData = {
  path: '/capabilities/growth-revenue',
  name: 'Growth & Revenue',
  hero: {
    eyebrow: 'Capability · Growth (GTM, Sales & Partnerships)',
    headline: [{ text: 'Most revenue problems are not channel problems. ' }, { text: 'They are system problems.', className: 'text-brand' }],
    body: "The pipeline works until it doesn't. The question is always why. Maxinor Growth operators embed inside your team and build the GTM strategy, sales motion, and partnerships that scale without the founder in every room.",
  },
  pains: {
    eyebrow: 'Where GTM Breaks',
    heading: [{ text: 'Three patterns that stall ' }, { text: 'revenue growth.', className: 'text-brand' }],
    items: [
      {
        title: 'The System That Does Not Scale',
        body: 'Every revenue motion starts with the founder closing every deal. This works until it becomes the ceiling. Adding headcount alone rarely fixes it without a pipeline system and playbook underneath.',
      },
      {
        title: 'Channel Confusion at Scale',
        body: 'Founders are bombarded with channel options and try several at once for mediocre results across all of them. The businesses that grow fast pick one or two and go deep with operator precision.',
      },
      {
        title: 'Revenue Ops Built Too Late',
        body: "A pipeline run on spreadsheets works at ₹5 Cr. At ₹30 Cr it's a liability -- forecasting breaks, visibility disappears. The infrastructure needs building before scale arrives, not after.",
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'growth and revenue capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Pipeline & GTM Layer',
        description: 'The strategy and systems that drive pipeline',
        groups: [{ label: 'Strategy', items: ['GTM Strategy', 'Pipeline Design', 'Sales Playbook', 'Pricing Architecture', 'Channel Buildout', 'Competitive Positioning'] }],
      },
      {
        tier: 'Sales & Partnerships Layer',
        description: 'How you close deals and build strategic relationships',
        groups: [{ label: 'Sales & BD', items: ['Sales Motion Design', 'Objection Handling', 'Channel Partnerships', 'Strategic Alliances', 'Partner Enablement'] }],
      },
      {
        tier: 'Revenue Operations Layer',
        description: 'The infrastructure that makes revenue compound',
        groups: [{ label: 'Ops', items: ['CRM and Pipeline Governance', 'Forecasting', 'Qualification Frameworks', 'Retention and Expansion', 'Growth Analytics'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'What We Build Together',
    heading: [{ text: 'Four engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'GTM Strategy and Channel Selection',
        body: 'We diagnose your pipeline, identify the highest-leverage channels for your ICP, and build a sequenced GTM plan with milestones and owner accountability.',
      },
      {
        title: 'Sales Playbook and Pipeline Design',
        body: 'A fully built sales motion -- qualification, objection handling, outreach sequences, and pipeline governance your team can run without the founder.',
      },
      {
        title: 'Partnerships and Business Development',
        body: 'Strategic alliance and channel partnership strategy -- identifying, structuring, and enabling partnerships that create a second growth engine alongside direct sales.',
      },
      {
        title: 'Revenue Operations and Analytics',
        body: 'Pipeline governance, forecasting, churn analysis, pricing architecture, and the reporting infrastructure that keeps growth accountable.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have owned the revenue number, ' }, { text: 'not just advised on it.', className: 'text-brand' }],
    team: 'Our Growth engagements are delivered by a team of operators with P&L backgrounds across GTM, sales, partnerships, and revenue operations. Each engagement is staffed based on the specific growth challenge -- strategy, sales, partnerships, or revenue ops -- so the right operator is in the room, not the nearest available one.',
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'What does GTM actually mean at Maxinor?',
        a: 'Not a strategy document. An operator joins your team and builds the pipeline and playbook with you. By the end, the system runs without the operator.',
      },
      {
        q: 'We already have a sales team. Can Maxinor still help?',
        a: "Yes. A sales team without a repeatable process is expensive. We diagnose why the team isn't performing and fix the system, not the people.",
      },
      {
        q: 'How long before we see pipeline results?',
        a: 'Most engagements show measurable improvement within 30-60 days. The full revenue operations system takes 90-120 days to fully operationalise.',
      },
      {
        q: 'What about offline and physical retail?',
        a: 'Yes. Our operators have built offline distributor networks and omnichannel operations for consumer brands. Online and offline are one revenue system, not two.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to build the ' }, { text: 'revenue system?', className: 'text-brand' }],
    body: "Whether you're breaking through a growth ceiling, picking the right channels, or building revenue operations your business has outgrown -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const OPERATIONS: CapabilityPageData = {
  path: '/capabilities/operations',
  name: 'Supply Chain & Operations',
  hero: {
    eyebrow: 'Capability · Operations',
    headline: [{ text: 'Scale breaks what was built ' }, { text: 'for an earlier version of the business.', className: 'text-brand' }],
    body: 'The supply chain that worked at ₹10 Cr buckles at ₹50 Cr. The processes that ran on founder memory become liabilities when the team doubles. Maxinor Operations operators have run these systems inside real businesses -- not designed them from the outside.',
  },
  pains: {
    eyebrow: 'Where Operations Break',
    heading: [{ text: 'Three operational patterns that ' }, { text: 'compound quietly.', className: 'text-brand' }],
    items: [
      {
        title: "The Supply Chain Built for Yesterday's Volume",
        body: 'Most supply chains are built reactively -- one vendor at a time, one arrangement at a time. The same patchwork that enabled early growth starts capping it: stockouts, vendor concentration, working capital trapped in the wrong places.',
      },
      {
        title: "Processes That Live in People's Heads",
        body: "The knowledge that makes a ₹5 Cr business run lives in the founder and a handful of key people. At ₹80 Cr, that's a crisis waiting for a trigger -- a departure, a system failure, or a due diligence process that exposes how little is documented.",
      },
      {
        title: 'Offline Complexity Online Tools Cannot Solve',
        body: 'Distributors and offline channels often carry 40-70% of revenue for a serious consumer brand. Managing national distribution at scale -- margins, conflicts, sell-through -- needs operator skills that no digital tool replaces.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'operations capability stack.', className: 'text-brand' }],
    intro: 'Four layers. Every operational function a scaling business needs.',
    layers: [
      {
        tier: 'Supply Chain Layer',
        description: 'How you build and run the physical operations of the business',
        groups: [{ label: 'Supply Chain', items: ['End-to-End Design', 'Vendor and Sourcing Management', 'Warehousing and Logistics', 'Manufacturing Coordination', 'Working Capital and Inventory Financing'] }],
      },
      {
        tier: 'Commercial Operations Layer',
        description: 'The business processes that make revenue scale',
        groups: [{ label: 'Business Ops', items: ['Revenue Operations', 'Pipeline Governance', 'CRM Design', 'Business Process Standardisation', 'Shared Services Design'] }],
      },
      {
        tier: 'Channel Operations Layer',
        description: 'How you manage distribution at scale -- online and offline',
        groups: [{ label: 'Channel', items: ['Offline Distributor Operations', 'National Channel Management', 'Margin Architecture', 'Omnichannel Coordination'] }],
      },
      {
        tier: 'Financial and Tech Operations Layer',
        description: 'The operational infrastructure underneath the business',
        groups: [{ label: 'Finance/Tech Ops', items: ['Financial Reporting', 'Financial Modelling', 'Fundraising Process Management', 'AI System Operations', 'DevOps and Data Ops'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'Supply Chain Design and Management',
        body: 'End-to-end supply chain audit, vendor rationalisation, and operational redesign for businesses where physical operations are a growth lever or a constraint.',
      },
      {
        title: 'Business Process and Revenue Operations',
        body: 'Mapping and redesigning the core operational processes of the business -- pipeline governance, CRM design, financial reporting, and process standardisation.',
      },
      {
        title: 'Channel and Distributor Operations',
        body: 'Building or restructuring the offline channel -- distributor network design, margin architecture, conflict resolution protocols, and the operational rhythm that makes national distribution run consistently.',
      },
      {
        title: 'COO-on-Demand',
        body: 'A Maxinor operator joins as the operational lead for a defined period -- owning supply chain, vendor management, manufacturing coordination, and cross-functional operations with full P&L accountability.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have run operations inside real businesses, ' }, { text: 'not designed them from the outside.', className: 'text-brand' }],
    team: 'Our Operations engagements are delivered by operators with direct P&L responsibility for physical, commercial, and channel operations inside real businesses. This includes end-to-end supply chain management, offline distribution at national scale, manufacturing coordination, and business process design -- matched to the specific operational challenge, not a generalist team.',
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Is this only relevant for companies with physical products?',
        a: 'No. Revenue operations, business process design, and financial operations apply to any business. Supply chain, manufacturing, and channel operations are specific to businesses with physical products or offline distribution.',
      },
      {
        q: 'Can Maxinor run operations on an ongoing basis?',
        a: 'Yes. The Venture CXO model is built for businesses that need a senior operations operator embedded for 6-12 months -- functioning as COO with full accountability for outcomes, not advisory input.',
      },
      {
        q: 'What does COO-on-Demand actually mean?',
        a: 'A Maxinor operator joins as the operational lead of your business for a defined period, owning supply chain, vendor relationships, and cross-functional operations. Accountable to the operational P&L -- not a consultant on the side.',
      },
      {
        q: 'Do you handle manufacturing operations?',
        a: 'Yes. Our operators have managed end-to-end manufacturing coordination -- vendor selection, production planning, quality control, and supply chain integration. This is hands-on operational work, not project management.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to build operations ' }, { text: 'that scale?', className: 'text-brand' }],
    body: "Whether you're restructuring a supply chain, rebuilding business processes, or running offline distribution at national scale -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const FINANCE_ACCOUNTING: CapabilityPageData = {
  path: '/capabilities/finance-accounting',
  name: 'Finance & Accounting',
  hero: {
    eyebrow: 'Capability · Finance & Accounting',
    headline: [{ text: 'Bad books do not show up ' }, { text: 'until the term sheet does.', className: 'text-brand' }],
    body: 'Most founders discover their financial infrastructure is not investor-ready during diligence, when it is too late to fix cheaply. Maxinor Finance & Accounting operators build the systems, reporting, and compliance discipline before you need them.',
  },
  pains: {
    eyebrow: 'Where Finance Breaks',
    heading: [{ text: 'Three patterns that cost founders ' }, { text: 'at the worst moment.', className: 'text-brand' }],
    items: [
      {
        title: 'Books That Cannot Survive Diligence',
        body: 'Most early-stage finance runs on a spreadsheet and a part-time bookkeeper. It works until a term sheet shows up and diligence exposes reconciliation gaps, inconsistent categorisation, and numbers that do not tie out.',
      },
      {
        title: 'No Real-Time Visibility Into the Business',
        body: 'Founders find out they are burning too fast at the board meeting, not the week it happened. Without a real MIS, cash flow planning becomes reactive, and reactive cash management is how good businesses run out of runway.',
      },
      {
        title: 'Compliance Treated as an Afterthought',
        body: 'GST filings, TDS, ROC compliance, and statutory audit requirements pile up quietly until a penalty or a blocked fundraise forces founders to deal with them all at once, under pressure, at the worst possible time.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'finance and accounting capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Financial Infrastructure Layer',
        description: 'The systems that produce reliable numbers',
        groups: [{ label: 'Infrastructure', items: ['Accounting Systems', 'Bookkeeping Processes', 'Chart of Accounts Design', 'Reconciliation Cadence', 'ERP Integration'] }],
      },
      {
        tier: 'Reporting & Planning Layer',
        description: 'How the business sees itself',
        groups: [{ label: 'Reporting', items: ['MIS and Board Reporting', 'Financial Modelling', 'Cash Flow Planning', 'Budgeting and Forecasting', 'Unit Economics Tracking'] }],
      },
      {
        tier: 'Compliance & Fundraising Layer',
        description: 'Staying audit-ready and investor-ready',
        groups: [{ label: 'Compliance', items: ['Statutory Compliance', 'Audit Readiness', 'Fundraising Data Room', 'Investor Reporting', 'Working Capital Management'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'Financial Systems and Bookkeeping Build',
        body: 'We design the chart of accounts, set up the accounting system, and build the reconciliation cadence that makes your books diligence-ready from day one.',
      },
      {
        title: 'MIS and Financial Modelling',
        body: 'A real-time financial reporting system and a modelling framework that tells you where the business stands before the board meeting, not during it.',
      },
      {
        title: 'Fundraising Finance Support',
        body: 'Data room preparation, financial narrative, and investor reporting that holds up to scrutiny -- built by operators who have closed rounds, not just filed taxes.',
      },
      {
        title: 'Compliance and Audit Readiness',
        body: 'Statutory compliance calendars, audit preparation, and the governance discipline that keeps compliance from becoming a fire drill.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have closed books and closed rounds, ' }, { text: 'not just filed returns.', className: 'text-brand' }],
    team: 'Our Finance & Accounting engagements are delivered by operators with direct experience building financial infrastructure, closing funding rounds, and managing compliance inside real businesses -- matched to the specific financial challenge, not a generalist accounting team.',
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'We already have a CA. Why do we need this?',
        a: 'A CA files your returns. This capability builds the financial infrastructure and reporting system your business runs on -- the two are complementary, not competing.',
      },
      {
        q: 'Can you help us get diligence-ready before a fundraise?',
        a: 'Yes. Most engagements start with a financial diligence audit -- identifying gaps in your books, reporting, and compliance before an investor finds them for you.',
      },
      {
        q: 'Do you handle statutory filings directly?',
        a: 'We build and manage the compliance calendar and work alongside your CA or a vetted partner for the actual filings, keeping accountability with Maxinor.',
      },
      {
        q: 'How does this connect to the Legal capability?',
        a: 'Finance & Accounting handles the numbers -- modelling, reporting, compliance. Legal handles the contracts and structuring. Fundraising engagements typically draw on both.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to build finance infrastructure that ' }, { text: 'holds up?', className: 'text-brand' }],
    body: "Whether you're preparing for diligence, fixing your reporting, or building compliance discipline from scratch -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const LEGAL: CapabilityPageData = {
  path: '/capabilities/legal',
  name: 'Legal',
  tagline: 'Founder agreements to regulatory navigation.',
  steps: [
    { name: 'Founder agreements', icon: FileText },
    { name: 'IP protection', icon: ShieldCheck },
    { name: 'Contract support', icon: Handshake },
    { name: 'Regulatory compliance', icon: Scale },
  ],
  hero: {
    eyebrow: 'Capability · Legal',
    headline: [{ text: 'Legal debt compounds ' }, { text: 'silently until it is expensive.', className: 'text-brand' }],
    body: "Most legal problems aren't sudden crises -- they're structures set up early that were never designed for the scale that followed. Maxinor's Legal operator has been inside the rooms where these problems compound, and knows how to prevent them.",
  },
  pains: {
    eyebrow: 'Where Legal Costs You',
    heading: [{ text: 'Three legal patterns that cost founders ' }, { text: 'at the worst moment.', className: 'text-brand' }],
    items: [
      {
        title: 'Agreements Built for Trust, Not Scale',
        body: "Co-founder agreements written for day-one trust, not the company that exists at ₹50 Cr. Vesting that didn't anticipate an exit, IP never formally assigned. When the relationship changes, the documentation usually isn't good enough.",
      },
      {
        title: 'Regulatory Exposure That Grows With the Business',
        body: 'A lending business at ₹2 Cr a month and one at ₹50 Cr are in different regulatory conversations. Most founders build at speed and address compliance structure later -- later is expensive.',
      },
      {
        title: 'Term Sheets Read in Isolation',
        body: "Most founders read their first term sheet without venture-specific counsel. The language that seems standard often isn't. By the time it matters -- at a liquidity event -- the structure is fixed.",
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'legal capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every legal function a high-growth business needs covered.',
    layers: [
      {
        tier: 'Founder and Company Structuring',
        description: 'The legal foundation the company is built on',
        groups: [{ label: 'Entity', items: ['Founder Agreements', 'Vesting Schedules', 'IP Assignment', 'Shareholder Agreements', 'Articles of Association'] }],
      },
      {
        tier: 'Regulatory and Compliance',
        description: 'Staying on the right side of the rules that govern your sector',
        groups: [{ label: 'Compliance', items: ['Regulatory Licensing Advisory', 'Sector Compliance (BFSI, Healthcare and others)', 'Employment Law', 'Data Protection and Privacy'] }],
      },
      {
        tier: 'Transactions and Commercial',
        description: 'The legal work at growth inflection points',
        groups: [{ label: 'Commercial', items: ['Term Sheet Review', 'M&A Advisory', 'Contract Negotiation', 'IP Protection'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'How legal work gets done ' }, { text: 'at Maxinor.', className: 'text-brand' }],
    items: [
      {
        title: 'Founder and Equity Structuring',
        body: 'Founder agreements, vesting, IP ownership, and shareholder structure -- reviewed, designed, or fixed. The legal foundation everything else depends on.',
      },
      {
        title: 'Regulatory Navigation',
        body: 'Sector-specific compliance advisory, licensing guidance, and regulatory architecture for businesses operating in or scaling into regulated sectors.',
      },
      {
        title: 'ESOP Legal Structuring',
        body: 'Company-law compliant ESOP pool design, vesting mechanics, and tax framework -- working alongside our Talent capability, which handles the compensation design intent.',
      },
      {
        title: 'Commercial and Transaction Legal',
        body: 'Term sheet review, M&A advisory, and contract negotiation -- particularly relevant at funding rounds, partnerships, and acquisition discussions.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'A legal operator with a practitioner track record ' }, { text: 'inside high-growth Indian businesses.', className: 'text-brand' }],
    people: [
      {
        name: 'Manik Sood',
        role: 'Partner, Legal',
        bg: 'ex-Paytm, ex-Zee Entertainment, ex-Healthkart. Founder, Law Grammar.',
        depth: "Corporate lawyer with deep experience inside some of India's most complex high-growth businesses -- navigating commercial, regulatory, and transactional legal complexity at scale. Delivers legal work directly as a Maxinor Partner; some engagements are supported through Law Grammar for execution. All work is engaged and billed through Maxinor.",
        slug: 'manik-sood',
        image: '/team/manik-sood-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'How is this different from hiring a lawyer or CA?',
        a: 'A CA handles compliance and accounting. A standard lawyer handles what you bring to them. Manik has been inside high-growth businesses -- he knows which legal problems are coming before they arrive and structures work around business outcomes.',
      },
      {
        q: 'How does Law Grammar fit in?',
        a: 'Manik is a Maxinor Partner who also runs Law Grammar. Some engagements are supported through it for execution. All work is engaged and billed through Maxinor -- not a referral.',
      },
      {
        q: 'Can you help with sector-specific regulatory matters?',
        a: "Yes. Manik's experience spans heavily across sectors including fintech, consumer health, ecommerce, real estate, white collar crime, trust/wills & estate matters, litigation support, liaisoning and representation before regulators, FSSAI compliances, Media & Entertainment. For sector-specific regulatory complexity -- we draw on both his direct experience and the relevant domain knowledge in our network.",
      },
      {
        q: 'What about data protection under the DPDP Act?',
        a: 'Yes -- privacy policy design, consent architecture, and data handling compliance are part of our regulatory capability.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to fix the legal foundation ' }, { text: 'before it becomes expensive?', className: 'text-brand' }],
    body: "Whether you're structuring a co-founder agreement, navigating a funding round, or building regulatory architecture for a new sector -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const TALENT_CULTURE: CapabilityPageData = {
  path: '/capabilities/talent-culture',
  name: 'Talent, Culture & Organisational Design',
  tagline: 'Scaling a company is ultimately about talent architecture and the growth and retention of people.',
  steps: [
    { name: 'Gap analysis', icon: Search },
    { name: 'Org design', icon: Network },
    { name: 'Hiring systems', icon: Users },
    { name: 'Performance frameworks', icon: Gauge },
  ],
  hero: {
    eyebrow: 'Capability · Talent, Culture and Organisational Design',
    headline: [{ text: 'The org that got you here ' }, { text: 'is the org that is slowing you down.', className: 'text-brand' }],
    body: 'Every org structure is designed for the version of the business it was built in. What works at 15 people breaks at 50. Maxinor People & Org operators embed inside your leadership team and build the structure the next stage actually needs.',
  },
  pains: {
    eyebrow: 'Where Founders Get Stuck',
    heading: [{ text: 'Three people problems that ' }, { text: 'compound quietly.', className: 'text-brand' }],
    items: [
      {
        title: 'The Org That Cannot Scale',
        body: "The founder is still making every call, every team waits on every other team, and nobody's clear on who owns what. This is an architecture problem -- fixing it means a new operating structure, not a reorg deck.",
      },
      {
        title: 'Hiring Without a System',
        body: 'Every founder knows they need great people. Few have a repeatable system to find them. Reactive hiring produces mis-hires, slow ramp times, and talent that churns before it compounds.',
      },
      {
        title: 'Culture by Accident',
        body: 'Culture is what happens when a decision is made under pressure, not a values poster. Most companies build it by accident and pay for it later in talent and performance.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'talent and org capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Talent Architecture Layer',
        description: 'How you find, assess, and onboard great people',
        groups: [{ label: 'Hiring', items: ['Role Definition', 'Hiring Systems', 'Structured Interviews', 'Onboarding Programmes', 'Leadership Hiring'] }],
      },
      {
        tier: 'Organisational Design Layer',
        description: 'How you structure the company to run without the founder',
        groups: [{ label: 'Structure', items: ['Org Design', 'Decision Rights Framework', 'Team Accountability', 'Management Cadence', 'Cross-Functional Coordination'] }],
      },
      {
        tier: 'Culture and Performance Layer',
        description: 'How you make the right behaviours stick',
        groups: [{ label: 'Culture', items: ['Culture Diagnosis', 'Performance Frameworks', 'ESOP Design Intent', 'Compensation Benchmarking', 'CXO Transition Planning'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four ways we work ' }, { text: 'with founders.', className: 'text-brand' }],
    items: [
      {
        title: 'Org Design and Restructuring',
        body: 'We map your organisation, identify structural bottlenecks, and design the operating structure your company needs at its next stage.',
      },
      {
        title: 'Hiring System Build',
        body: 'Role scorecards, interview frameworks, sourcing playbooks, and onboarding programmes -- a repeatable system your team can run without the founder.',
      },
      {
        title: 'Culture Diagnosis and Design',
        body: 'A structured assessment of what your culture actually is versus what you want it to be, with a practical plan to close the gap through management behaviour and incentive alignment.',
      },
      {
        title: 'ESOP and Compensation Design',
        body: 'Compensation benchmarking and ESOP design intent -- the retention strategy and pool rationale. Legal structuring runs through our Legal capability.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'An operator who has built and scaled teams, ' }, { text: 'not just advised on it.', className: 'text-brand' }],
    people: [
      {
        name: 'Parool Duggal',
        role: 'Partner, People & Org',
        bg: 'ex-Bijnis, ex-EcomXpress, ex-AuthBridge',
        depth: 'People and culture operator with hands-on experience building HR infrastructure, hiring systems, and high-performing teams inside high-growth startups. Has led TA and HR ops at companies backed by Westbridge and Sequoia.',
        slug: 'parool-duggal',
        image: '/team/parool-duggal-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders ' }, { text: 'ask us most.', className: 'text-brand' }],
    items: [
      {
        q: 'When should we think about org design?',
        a: "Earlier than most founders do. If the founder is still the decision bottleneck above 20 people, start now -- not after you've scaled further.",
      },
      {
        q: 'We have high attrition. Where do we start?',
        a: 'Almost always with an exit interview analysis and culture diagnosis. Attrition is a symptom -- management quality, compensation misalignment, or role clarity is usually the cause.',
      },
      {
        q: 'How does ESOP design work here vs. your Legal capability?',
        a: 'We design the intent -- pool rationale, vesting structure, and compensation benchmarking. Legal structuring, company-law compliance, and tax treatment run through our Legal capability with Manik Sood.',
      },
      {
        q: 'Can you help us hire our first senior leaders?',
        a: 'Yes -- role definition, scorecard, process, and evaluation. Plus transition planning when they join an existing team.',
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to build the org your ' }, { text: 'company needs?', className: 'text-brand' }],
    body: "Whether you're designing org structure for the next stage, building a hiring system, or fixing culture before it costs you your best people -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

const VENTURE_CAPITAL: CapabilityPageData = {
  path: '/capabilities/venture-capital',
  name: 'Venture Capital',
  hero: {
    eyebrow: 'Capability · Venture Capital',
    headline: [{ text: 'Deal flow where we already know ' }, { text: 'the business works.', className: 'text-brand' }],
    body: 'Every investment from Maxinor comes with something most deal flow does not: an operator who has been inside the business, seen the real unit economics, and validated the execution capacity of the founding team.',
  },
  pains: {
    eyebrow: 'Where Capital Is Flying Blind',
    heading: [{ text: 'Three patterns that make early-stage ' }, { text: 'investing unreliable.', className: 'text-brand' }],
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
        title: 'The Deal Flow Quality Problem',
        body: 'Volume of deal flow is not the problem. Quality is. Finding companies with real traction, real teams, and real operator depth is the hardest part of early-stage capital deployment.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'venture capital capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Sourcing & Diligence Layer',
        description: 'How opportunities are found and validated',
        groups: [{ label: 'Deal Flow', items: ['Operator-Validated Sourcing', 'Founder and Team Assessment', 'Unit Economics Diligence', 'Market and Competitive Analysis'] }],
      },
      {
        tier: 'Structuring Layer',
        description: 'How capital is deployed and protected',
        groups: [{ label: 'Capital Structuring', items: ['Milestone-Linked Tranches', 'Term Sheet Design', 'Cap Table Structuring', 'Governance Rights'] }],
      },
      {
        tier: 'Portfolio Layer',
        description: 'How value is protected and compounded after investment',
        groups: [{ label: 'Portfolio Support', items: ['Post-Investment Operator Support', 'Portfolio Governance and Reporting', 'Follow-on Strategy', 'Co-Investment and Syndication'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four ways capital moves ' }, { text: 'through Maxinor.', className: 'text-brand' }],
    items: [
      {
        title: 'Operator-Validated Deal Sourcing',
        body: 'Every company we bring to capital deployment has had a Maxinor operator inside the business -- real unit economics and execution capacity assessed before any cheque is discussed.',
      },
      {
        title: 'Milestone-Linked Structuring',
        body: 'Capital released in tranches tied to execution milestones, lowering risk at each stage and keeping founders accountable to delivery, not just the raise.',
      },
      {
        title: 'Post-Investment Operator Support',
        body: 'The Maxinor operator stays inside the business after investment. Execution risk does not spike the day the capital lands.',
      },
      {
        title: 'Portfolio Governance and Reporting',
        body: 'Structured reporting cadence, board support, and follow-on strategy that keeps portfolio value visible and protected.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'Operators who have owned P&L ' }, { text: 'before they owned a cheque book.', className: 'text-brand' }],
    team: 'Our Venture Capital engagements are led by operators with direct P&L and fundraising experience, working alongside the sector and functional operator who has already been inside the business being evaluated -- so capital decisions are made with evidence, not just conviction.',
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders and investors usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Is this Maxinor investing its own capital, or advising others who invest?',
        a: 'Both. Maxinor deploys capital directly into ventures we have operated inside, and we structure co-investment and syndicate opportunities for external investors who want the same operator-validated diligence.',
      },
      {
        q: 'What stage does this capability focus on?',
        a: 'Primarily pre-seed to Series A, where operator-level diligence has the highest signal advantage over a standard pitch process.',
      },
      {
        q: 'How is this different from a traditional VC fund?',
        a: 'A traditional VC evaluates from the outside. We evaluate from the inside -- an operator has already been embedded in the business before the investment decision is made.',
      },
      {
        q: 'Can portfolio companies access more than just capital?',
        a: 'Yes. Every portfolio company retains access to the full Maxinor operator network across GTM, product, operations, and finance -- capital is one part of the relationship, not the whole of it.',
      },
    ],
  },
  close: {
    eyebrow: 'Join the Network',
    heading: [{ text: 'Ready to deploy capital with evidence, ' }, { text: 'not just conviction?', className: 'text-brand' }],
    body: "Whether you're a founder raising or an investor looking for operator-validated deal flow -- start here.",
  },
};

const MERGERS_ACQUISITIONS: CapabilityPageData = {
  path: '/capabilities/mergers-acquisitions',
  name: 'M&A',
  hero: {
    eyebrow: 'Capability · M&A',
    headline: [{ text: 'The deal closing is the easy part. ' }, { text: 'Integration is where value is won or lost.', className: 'text-brand' }],
    body: 'Most founders go through an M&A process once or twice in their careers. Maxinor M&A operators have sat on both sides of the table -- bringing the valuation discipline, negotiation experience, and integration planning that most first-time sellers and buyers do not have in-house.',
  },
  pains: {
    eyebrow: 'Where Deals Break Down',
    heading: [{ text: 'Three patterns that kill transactions ' }, { text: 'or waste the value in them.', className: 'text-brand' }],
    items: [
      {
        title: 'Valuation Detached From Reality',
        body: 'Most first-time sellers anchor on a number they read somewhere, not a valuation grounded in comparable transactions and defensible financial projections. That gap kills deals in the negotiation room.',
      },
      {
        title: 'Due Diligence Surprises',
        body: 'Deals fall apart in diligence when founders have not done the internal audit first -- undisclosed liabilities, weak contracts, or cap table issues that surface at the worst possible moment.',
      },
      {
        title: 'Integration Treated as an Afterthought',
        body: 'The deal closing is the easy part. Most M&A value is lost in the first 100 days of integration when nobody owned the plan for combining teams, systems, and customers.',
      },
    ],
  },
  stack: {
    eyebrow: 'Capability Stack',
    heading: [{ text: 'The full ' }, { text: 'M&A capability stack.', className: 'text-brand' }],
    intro: 'Three layers. Every capability mapped. Select a layer to explore what sits inside it.',
    layers: [
      {
        tier: 'Deal Origination Layer',
        description: 'Finding and evaluating the right counterparties',
        groups: [{ label: 'Origination', items: ['Buy-Side Target Identification', 'Sell-Side Positioning', 'Strategic Fit Assessment', 'Initial Valuation'] }],
      },
      {
        tier: 'Transaction Layer',
        description: 'Structuring and negotiating the deal',
        groups: [{ label: 'Transaction', items: ['Valuation and Deal Structuring', 'Term Sheet Negotiation', 'Due Diligence Coordination', 'Definitive Agreement Support'] }],
      },
      {
        tier: 'Integration Layer',
        description: 'Making the combined entity actually work',
        groups: [{ label: 'Integration', items: ['Post-Merger Integration Planning', 'Team and Culture Integration', 'Systems Consolidation', 'Synergy Realisation Tracking'] }],
      },
    ],
  },
  engage: {
    eyebrow: 'How We Engage',
    heading: [{ text: 'Four engagement types. ' }, { text: 'All operator-led.', className: 'text-brand' }],
    items: [
      {
        title: 'Buy-Side Advisory',
        body: 'Target identification, strategic fit assessment, and valuation support for founders and corporates looking to acquire.',
      },
      {
        title: 'Sell-Side Advisory',
        body: 'Positioning your business for the strongest possible outcome -- valuation defence, buyer identification, and negotiation support through to close.',
      },
      {
        title: 'Due Diligence Coordination',
        body: 'Managing the diligence process end to end -- financial, legal, and operational -- so nothing surfaces late that could have been caught early.',
      },
      {
        title: 'Post-Merger Integration',
        body: 'A structured 100-day integration plan covering team, systems, and customers -- because the deal closing is the start of the value creation, not the end.',
      },
    ],
  },
  operators: {
    eyebrow: 'The Team Behind This',
    heading: [{ text: 'An operator who has structured deals ' }, { text: 'from both sides of the table.', className: 'text-brand' }],
    people: [
      {
        name: 'Manik Sood',
        role: 'Partner, M&A',
        bg: 'ex-Paytm, ex-Zee Entertainment, ex-Healthkart. Founder, Law Grammar.',
        depth: "Corporate lawyer with deep experience inside some of India's most complex high-growth businesses -- navigating commercial, regulatory, and transactional legal complexity at scale, including M&A structuring, term sheet negotiation, and post-merger legal integration.",
        slug: 'manik-sood',
        image: '/team/manik-sood-v3.webp',
      },
    ],
  },
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'What founders usually ' }, { text: 'ask first.', className: 'text-brand' }],
    items: [
      {
        q: 'Do you work on both sides of a transaction?',
        a: 'Yes -- buy-side and sell-side, though never on the same deal at the same time. We structure engagements to avoid any conflict of interest.',
      },
      {
        q: 'What size of transactions do you support?',
        a: 'Primarily early to growth-stage transactions where founders need operator-level M&A support without the overhead of a bulge-bracket advisory retainer.',
      },
      {
        q: 'How does this connect to the Legal capability?',
        a: 'M&A handles the deal strategy, valuation, and negotiation. Legal handles the definitive agreements, term sheet review, and contract execution. Every M&A engagement draws on both.',
      },
      {
        q: 'Can you help with post-merger integration if you did not run the deal?',
        a: "Yes. Integration planning is often the most underinvested part of M&A, and we take on standalone integration engagements even when we weren't the deal advisor.",
      },
    ],
  },
  close: {
    eyebrow: 'Work With Us',
    heading: [{ text: 'Ready to navigate a transaction the ' }, { text: 'right way?', className: 'text-brand' }],
    body: "Whether you're evaluating an acquisition, preparing to sell, or planning integration after a deal has closed -- start here.",
    note: 'Every engagement ends with the system running without us. We build it, we embed until it works, and we hand it over to your team -- fully documented, fully owned by you.',
  },
};

export const CAPABILITY_PAGES: Record<string, CapabilityPageData> = typesetAll({
  'ai-tech': AI_TECH,
  'product-research': PRODUCT_RESEARCH,
  'brand-marketing': BRAND_MARKETING,
  'growth-revenue': GROWTH_REVENUE,
  operations: OPERATIONS,
  'finance-accounting': FINANCE_ACCOUNTING,
  legal: LEGAL,
  'talent-culture': TALENT_CULTURE,
  'venture-capital': VENTURE_CAPITAL,
  'mergers-acquisitions': MERGERS_ACQUISITIONS,
});
