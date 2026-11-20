// The words of the five audience pages (Ventures, SME, Corporate, Investors and the AI GCC) and Venture Investment, exactly as on the live
// site. Only the design around them is new, and only the flip books' step names are shortened, each from its own
// card's text. Never add figures.

import {
  Activity,
  BadgeCheck,
  Banknote,
  Blocks,
  Bot,
  Briefcase,
  Building2,
  Calculator,
  ChartLine,
  ClipboardCheck,
  Cloud,
  Compass,
  Cpu,
  Crosshair,
  DoorOpen,
  FileText,
  Flag,
  FlaskConical,
  FolderLock,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  Handshake,
  Eye,
  Inbox,
  Layers,
  LayoutDashboard,
  Landmark,
  Lightbulb,
  ListOrdered,
  Lock,
  LogOut,
  Map as MapIcon,
  Megaphone,
  Network,
  Plug,
  Repeat,
  Rocket,
  Scale,
  Search,
  Server,
  Share2,
  ShieldAlert,
  ShoppingBag,
  ShieldCheck,
  SlidersHorizontal,
  Sprout,
  Star,
  Stethoscope,
  Target,
  TrendingUp,
  Trophy,
  UserCheck,
  UserPlus,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { Card } from '@/components/home/capabilitySteps';
import type { CapabilityItem, CourseStep, Heading, Plan } from '@/components/inner/InnerSections';
import type { TextPart } from '@/components/motion/RevealText';
import { ROUTES, type CompassPoint } from '@/components/page/Paper';
import { typesetAll } from '@/lib/typeset';

// The five audiences round the opening's compass, clockwise in the navigation's order. The short labels sit at the
// compass's widest points, so the long ones never run off a phone screen.
export const AUDIENCES = [
  { label: 'Ventures', href: '/startups', bearing: 0 },
  { label: 'SME', href: '/sme', bearing: 72 },
  { label: 'Corporate', href: '/corporate', bearing: 144 },
  { label: 'Investors', href: '/investors', bearing: 216 },
  { label: 'AI GCC', href: '/capability-centre', bearing: 288 },
] as const satisfies readonly CompassPoint[];

/** A card whose flip book turns through four steps named in its own text, ending on the orange outcome. */
export type BookItem = { title: string; body: string; steps: Card[] };

// Each section between the opening and the questions, in page order. `rail` names it on the side rail when its
// eyebrow is too long there.
export type Block = { id: string; rail?: string } & (
  | (Heading & { kind: 'pains'; items: { title: string; body: string }[] })
  | (Heading & { kind: 'books'; intro?: string; items: BookItem[] })
  | (Heading & { kind: 'capabilities'; items: CapabilityItem[] })
  | (Heading & { kind: 'course'; steps: CourseStep[] })
  | (Heading & { kind: 'plans'; items: Plan[]; cta?: string })
  | (Heading & { kind: 'audiences'; body: string; items: { label: string; detail: string; href: string }[] })
  | (Heading & { kind: 'reasons'; intro: string; label: string; items: { title: string; body: string }[]; stats: { value: string; label: string }[] })
);

export type AudiencePageData = {
  id: string;
  /** The page's short name, on the side rail and in the enquiry. */
  audience: string;
  /** The opening's compass, when it is not the five audiences with this one marked. */
  compass?: { points: readonly CompassPoint[]; here: string };
  hero: {
    eyebrow: string;
    headline: TextPart[];
    body: string;
    chips: string[];
    primary: string;
    secondary: { label: string; href: string };
  };
  blocks: Block[];
  faq: Heading & { items: { q: string; a: string }[] };
  // The old closing button's label is carried by the enquiry form's own heading.
  close: Heading & { body: string };
};

const accent = 'text-brand';

/* ------------------------------------------------------------------ Ventures */

const VENTURES: AudiencePageData = {
  id: 'startups',
  audience: 'Ventures',
  hero: {
    eyebrow: 'For Venture',
    headline: [{ text: 'You have the idea. ' }, { text: 'We bring the operators who have done it before.', className: accent }],
    body: 'Maxinor works with founders from pre-product through to Series A. We do not advise. We embed. Our operators have built and scaled real businesses and they do that again with you, accountable to the same milestones you are.',
    chips: ['Seed to Series A', 'Embedded Operators', 'Milestone Accountability'],
    primary: 'Pitch to Maxinor',
    secondary: { label: 'See how we scale', href: '/scale' },
  },
  blocks: [
    {
      id: 'right-for-you',
      rail: 'Right for you?',
      kind: 'pains',
      eyebrow: 'Is Maxinor Right For You?',
      heading: [{ text: 'We work best with founders ' }, { text: 'who have a clear problem.', className: accent }],
      items: [
        {
          title: 'You have product-market fit but growth has stalled',
          body: 'You have customers. Revenue is real. But the path from ₹1 Cr–₹10 Cr looks unclear. The founder-led sales motion is maxing out and you need an operator to build the machine.',
        },
        {
          title: 'You have an idea in a sector where execution is everything',
          body: 'You have deep domain expertise and a validated white space. What you need is an operator co-creator who can build the product, the GTM, and the team alongside you from day one.',
        },
        {
          title: 'You are 6 to 12 months from a Series A and your data room is not ready',
          body: 'Traction exists but the metrics are not clean, the unit economics story is not tight, and your operating model does not look like a Series A company yet.',
        },
      ],
    },
    {
      id: 'what-you-get',
      kind: 'books',
      eyebrow: 'What You Get',
      heading: [{ text: 'Operators, not advisors. ' }, { text: 'Execution, not advice.', className: accent }],
      items: [
        {
          title: 'Embedded Execution',
          body: 'A Maxinor operator joins your team and owns a function. They run your pipeline, manage your team, and are accountable to weekly milestones. They are in the room, not on a monthly call.',
          steps: [
            { name: 'Joins your team', icon: UserPlus },
            { name: 'Owns a function', icon: Briefcase },
            { name: 'Runs your pipeline', icon: Workflow },
            { name: 'Weekly milestones', icon: Flag },
          ],
        },
        {
          title: 'Cross-Domain Operator Network',
          body: 'Access to the full Maxinor operator network across GTM, AI and Tech, Talent and Org Design, Operations, FinTech, Healthcare, and D2C. One engagement gives you the depth of an entire executive team.',
          steps: [
            { name: 'GTM', icon: Megaphone },
            { name: 'AI and Tech', icon: Cpu },
            { name: 'Talent and Org Design', icon: Users },
            { name: 'An entire executive team', icon: Network },
          ],
        },
        {
          title: 'Milestone-Linked Capital',
          body: 'The best Venture Scale engagements evolve into investment relationships. Capital is deployed in tranches tied to execution outcomes, not time-based tranches that misalign incentives.',
          steps: [
            { name: 'Venture Scale engagement', icon: Handshake },
            { name: 'Investment relationship', icon: Banknote },
            { name: 'Capital in tranches', icon: Layers },
            { name: 'Tied to execution outcomes', icon: Target },
          ],
        },
        {
          title: 'Series A Preparation',
          body: 'Clean metrics, a tight unit economics narrative, a data room that holds up to investor scrutiny, and introductions to investors who trust the Maxinor operator network.',
          steps: [
            { name: 'Clean metrics', icon: ChartLine },
            { name: 'Unit economics narrative', icon: Calculator },
            { name: 'Data room', icon: FolderLock },
            { name: 'Investor introductions', icon: Handshake },
          ],
        },
      ],
    },
    {
      id: 'engagement-models',
      kind: 'plans',
      eyebrow: 'Engagement Models',
      heading: [{ text: 'Three ways ' }, { text: 'to start.', className: accent }],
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
  ],
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Frequently asked ' }, { text: 'questions.', className: accent }],
    items: [
      {
        q: 'What stage do you work with?',
        a: 'From pre-product through to pre-Series A. For Venture Build we start from idea or early prototype. For Venture Scale we need product-market fit and some revenue, typically ₹1 Cr–₹20 Cr ARR.',
      },
      {
        q: 'How is this different from joining an accelerator?',
        a: 'Accelerators give you a cohort, a programme, and a network. Maxinor gives you an operator who works with you daily, builds with you, and is accountable to the same milestones you are. There is no cohort, no demo day, and no 12-week curriculum.',
      },
      {
        q: 'Do I have to give up equity?',
        a: 'Discovery is a fixed fee with no equity. The Partnership model involves a small equity stake aligned to execution milestones. We structure to minimise dilution while creating real alignment.',
      },
      {
        q: 'How do I know if an engagement is working?',
        a: 'We set measurable milestones at the start of every engagement. If we do not hit them, we diagnose why and adjust. Operators are accountable to outcomes, not hours.',
      },
      {
        q: 'Can Maxinor help me raise my next round?',
        a: 'Yes, but not as a placement agent. We prepare you for fundraising by fixing the metrics, the narrative, and the data room. Founders who raise through us raise because they are genuinely ready.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'The best founders work with operators, ' }, { text: 'not just advisors.', className: accent }],
    body: 'Tell us about your startup. Where you are, where you are trying to go, and what is blocking you. We will tell you if there is a fit.',
  },
};

/* ------------------------------------------------------------------ SME */

const SME: AudiencePageData = {
  id: 'sme',
  audience: 'SME',
  hero: {
    eyebrow: 'For SMEs',
    headline: [{ text: 'You built a real business. ' }, { text: "Now let's make it compete like a startup.", className: accent }],
    body: 'Indian SMEs generate 30% of GDP and employ 110 million people. Most have products, customers, and cash flow that most Venture would die for. What they lack is execution speed, digital infrastructure, and the operator depth to compete in a world moving fast.',
    chips: ['Operator-Led', 'AI-Native', '₹0 Cr–₹100 Cr Revenue'],
    primary: 'Talk to an operator',
    secondary: { label: 'See how we scale', href: '/scale' },
  },
  blocks: [
    {
      id: 'the-problem',
      kind: 'pains',
      eyebrow: 'The SME Problem',
      heading: [{ text: 'The three things holding ' }, { text: 'most Indian SMEs back.', className: accent }],
      items: [
        {
          title: 'Speed vs Stability',
          body: 'SMEs are built on relationships, trust, and domain expertise accumulated over decades. Venture move fast and break things. The challenge is acquiring startup-level execution speed without breaking what makes the SME valuable: client trust, operational discipline, and institutional knowledge.',
        },
        {
          title: 'The Digital Infrastructure Gap',
          body: 'Most Indian SMEs run on Excel, WhatsApp, and informal relationships. This works at ₹5 Cr revenue. It becomes a ceiling at ₹20 Cr. Without the right data infrastructure, CRM, and operational systems, growth creates chaos rather than compounding.',
        },
        {
          title: 'The Talent Access Problem',
          body: 'Attracting senior talent is hard for SMEs. The perception gap is real. A 200-person SME with ₹30 Cr revenue cannot easily hire a strong CMO or COO. Fractional operator access changes this calculus entirely.',
        },
      ],
    },
    {
      id: 'what-we-do',
      kind: 'capabilities',
      eyebrow: 'What We Do',
      heading: [{ text: 'Four ways we make ' }, { text: 'SMEs compete.', className: accent }],
      items: [
        {
          href: '/capabilities/growth-revenue',
          title: 'GTM and Revenue Growth',
          items: [
            'Sales playbook design and pipeline systems',
            'Performance and brand marketing buildout',
            'Distribution channel expansion',
            'Pricing architecture and margin improvement',
            'Customer acquisition and retention frameworks',
            'B2B and B2C go-to-market strategy',
          ],
        },
        {
          href: '/capabilities/ai-tech',
          title: 'Digital Transformation and AI',
          items: [
            'Legacy system modernisation',
            'CRM and operational infrastructure',
            'AI-powered workflow automation',
            'Data infrastructure and analytics',
            'ERP and supply chain digitalisation',
            'AI use-case identification and deployment',
          ],
        },
        {
          href: '/capabilities/talent-culture',
          title: 'Talent as a Service',
          items: [
            'Fractional CXO access without full-time cost',
            'Key leadership hiring and onboarding',
            'Org design for the next growth stage',
            'Performance frameworks and accountability systems',
            'ESOP and compensation design',
            'Culture building for scaling teams',
          ],
        },
        {
          href: '/capabilities/operations',
          title: 'Operations and Risk',
          items: [
            'Supply chain and vendor optimisation',
            'Financial operations and cost discipline',
            'Compliance and regulatory frameworks',
            'Risk identification and mitigation',
            'Process design and workflow standardisation',
            'Reporting infrastructure and dashboards',
          ],
        },
      ],
    },
    {
      id: 'who-this-is-for',
      kind: 'course',
      eyebrow: 'Who This Is For',
      heading: [{ text: 'Maxinor works with SMEs ' }, { text: 'at every stage of growth.', className: accent }],
      steps: [
        {
          phase: '₹0 Cr–₹10 Cr',
          detail: 'Establishing systems, hiring the first real team, and building the foundation for growth.',
          note: { label: 'Focus', text: 'Operational infrastructure and first repeatable sales motion.' },
        },
        {
          phase: '₹10 Cr–₹50 Cr',
          detail:
            'Breaking through the plateau, competing with better-funded Venture, and building the management depth to run without the founder in every room.',
          note: { label: 'Focus', text: 'GTM, talent, and digital transformation.' },
        },
        {
          phase: '₹50 Cr–₹100 Cr and Beyond',
          detail: 'Preparing for institutional capital, building a board-ready company, and unlocking the next stage of scale.',
          note: { label: 'Focus', text: 'AI, operations excellence, and market expansion.' },
        },
      ],
    },
  ],
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Frequently asked ' }, { text: 'questions.', className: accent }],
    items: [
      {
        q: 'Is Maxinor only for Venture or do you work with traditional businesses too?',
        a: 'We work with both. SMEs are actually often better positioned than Venture: you have real revenue, real customers, and real operations. The challenge is adding the execution speed and digital infrastructure that Venture are built around.',
      },
      {
        q: 'We are profitable. Why do we need Maxinor?',
        a: 'Profitability at ₹10 Cr does not mean efficiency. Most profitable SMEs are leaving significant revenue on the table through underperforming channels, poor pricing architecture, and slow adoption of tools that would reduce cost and increase margin.',
      },
      {
        q: 'How is fractional CXO access different from hiring a consultant?',
        a: 'A consultant delivers a report. A fractional CXO operates as part of your leadership team. They manage people, run meetings, own KPIs, and are accountable to the same outcomes you are. It costs a fraction of a full-time hire.',
      },
      {
        q: 'Do you work across India or only in metros?',
        a: 'We work across India. Many of our SME engagements are with businesses in Tier 2 and Tier 3 cities who need operator-level expertise that is not locally available.',
      },
      {
        q: 'What does the engagement look like practically?',
        a: 'It starts with a 30-day diagnosis that maps your business, identifies the 2-3 highest-leverage opportunities, and assigns the right operator. From there, it is a 6 to 12 month embedded engagement with clear milestones and measurable outcomes.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: "India's best SMEs are choosing " }, { text: 'operators over advisors.', className: accent }],
    body: 'The conversation starts with understanding your business. Tell us about your revenue, your constraints, and where you are trying to go. We will tell you if there is a fit.',
  },
};

/* ------------------------------------------------------------------ Corporate */

const CORPORATE: AudiencePageData = {
  id: 'corporate',
  audience: 'Corporate',
  hero: {
    eyebrow: 'For Corporates',
    headline: [{ text: 'Large companies move slow. ' }, { text: 'We help you move fast without breaking what works.', className: accent }],
    body: 'Corporates have assets that startups cannot buy: distribution, brand, regulatory standing, and institutional trust. What they often lack is startup-speed execution, AI-native thinking, and the operator depth to build new revenue streams quickly. Maxinor bridges that gap.',
    chips: ['Corporate Innovation', 'Venture Building', 'AI Transformation'],
    primary: 'Partner with Maxinor',
    secondary: { label: 'See our capabilities', href: '/capabilities' },
  },
  blocks: [
    {
      id: 'the-problem',
      kind: 'pains',
      eyebrow: 'The Problem',
      heading: [{ text: 'Why innovation programmes fail ' }, { text: 'inside large companies.', className: accent }],
      items: [
        {
          title: 'The Innovation Theatre Problem',
          body: 'Most corporate innovation is designed to produce announcements, not products. Accelerator programmes that never deploy capital. Hackathons with no follow-through. Labs that report to a function nobody cares about. The gap is not ideas. It is execution accountability and operator-level seriousness.',
        },
        {
          title: 'The Build vs Buy Dilemma',
          body: 'Building internal takes too long. Acquiring is expensive and integration kills the value. Partnering with startups is hit and miss. The operator model offers a fourth option: co-build with embedded experts who are accountable to outcomes, not programmes.',
        },
        {
          title: 'The AI Adoption Gap',
          body: 'Every large corporate has an AI strategy. Few have an AI system producing real business outcomes. The distance between strategy and reality is almost always the same: wrong use cases, wrong tools, and no operator with actual AI deployment experience making the technical calls.',
        },
      ],
    },
    {
      id: 'engagement-models',
      kind: 'books',
      eyebrow: 'Engagement Models',
      heading: [{ text: 'Three engagement models ' }, { text: 'for corporate partners.', className: accent }],
      items: [
        {
          title: 'Corporate Accelerators',
          body: 'Design and run bespoke accelerator programmes aligned to your strategic goals. Source and evaluate startups solving your specific business problems. Run structured pilots with commercial intent. Deploy capital into winners with clear integration pathways.',
          steps: [
            { name: 'Bespoke programme', icon: Compass },
            { name: 'Source and evaluate startups', icon: Search },
            { name: 'Structured pilots', icon: FlaskConical },
            { name: 'Capital into winners', icon: Rocket },
          ],
        },
        {
          title: 'Venture Building and Spin-offs',
          body: 'Co-create new ventures using your corporate assets, IP, distribution, or market access. Maxinor brings the operator execution, technology infrastructure, and founding team assembly. You provide the strategic resource. Together we build a new business unit or spin-off.',
          steps: [
            { name: 'Your corporate assets', icon: Building2 },
            { name: 'Operator execution', icon: Wrench },
            { name: 'Founding team assembly', icon: Users },
            { name: 'New business unit or spin-off', icon: GitBranch },
          ],
        },
        {
          title: 'AI Transformation',
          body: 'AI strategy and use-case prioritisation aligned to business outcomes. End-to-end AI build and deployment with embedded operators. Agentic workflow automation that reduces headcount dependency. AI Centre of Excellence design and talent development.',
          steps: [
            { name: 'Use-case prioritisation', icon: ListOrdered },
            { name: 'AI build and deployment', icon: Cpu },
            { name: 'Agentic workflow automation', icon: Bot },
            { name: 'AI Centre of Excellence', icon: GraduationCap },
          ],
        },
      ],
    },
    {
      id: 'how-it-works',
      kind: 'course',
      eyebrow: 'How It Works',
      heading: [{ text: 'Operator-led. ' }, { text: 'Outcome-accountable.', className: accent }],
      steps: [
        {
          phase: 'Strategic Alignment',
          detail:
            'We start with your innovation priorities, not a generic programme template. What business problem are we solving? What does success look like in 12 months? What assets can corporate contribute?',
        },
        {
          phase: 'Programme Design',
          detail:
            'We design the engagement model around your goals: accelerator, venture build, AI transformation, or a combination. Every programme has defined milestones, owner accountability, and commercial outcomes.',
        },
        {
          phase: 'Embedded Execution',
          detail:
            'Maxinor operators embed inside the corporate programme team. We run the process, evaluate startups or co-build ventures, and stay accountable to outcomes rather than activities.',
        },
        {
          phase: 'Commercial Outcome',
          detail:
            'Pilot integrations with portfolio startups, new venture launches, or deployed AI systems with measurable business impact. We measure against business metrics, not programme metrics.',
        },
      ],
    },
  ],
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Everything you ' }, { text: 'need to know.', className: accent }],
    items: [
      {
        q: 'Do you work with Indian corporates or only MNCs?',
        a: 'Both. We work with large Indian conglomerates, family-run businesses at scale, and the India arms of global MNCs. The engagement model adapts to the organisational structure and decision-making style of each.',
      },
      {
        q: 'How is a Maxinor accelerator different from a standard corporate accelerator?',
        a: 'Most corporate accelerators are designed to produce PR. Ours are designed to produce pilots and commercial outcomes. Every startup in the programme has a defined corporate champion, a commercial problem statement, and a 90-day pilot objective.',
      },
      {
        q: 'What does venture building with Maxinor look like commercially?',
        a: 'We structure as a co-founder arrangement. The corporate contributes the assets, distribution, and strategic capital. Maxinor contributes the operator execution and technology build. Equity is split to reflect the contribution of each party.',
      },
      {
        q: 'We already have an in-house AI team. How does Maxinor add value?',
        a: 'We complement in-house teams rather than competing with them. Typically we bring the business-side operator judgment and use-case prioritisation that pure engineering teams struggle with, plus the execution speed that large internal teams cannot match.',
      },
      {
        q: 'How long does a typical corporate engagement run?',
        a: 'Our accelerator programmes run in 4 to 6 month cohorts. Venture building engagements run 6 to 12 months to first commercial milestone. AI transformation engagements range from 90-day pilots to 12-month full transformation programmes.',
      },
    ],
  },
  close: {
    eyebrow: 'Partner With Us',
    heading: [{ text: 'Corporates that innovate with operators, not just advisors, ' }, { text: 'move faster.', className: accent }],
    body: 'The conversation starts with your innovation priorities and the business outcomes you need. We will tell you which engagement model fits best and what a 12-month success looks like.',
  },
};

/* ------------------------------------------------------------------ Investors */

const INVESTORS: AudiencePageData = {
  id: 'investors',
  audience: 'Investors',
  hero: {
    eyebrow: 'For Investors',
    headline: [{ text: 'Deal flow where we already know ' }, { text: 'the business works.', className: accent }],
    body: 'Every investment opportunity from Maxinor comes with something most deal flow does not: an operator who has been inside the business, seen the real unit economics, and validated the execution capacity of the founding team. That is the Maxinor edge.',
    chips: ['Operator-Validated', 'Co-Investment Access', 'Pre-seed to Series A'],
    primary: 'Join our investor network',
    secondary: { label: 'See our investment thesis', href: '/investment' },
  },
  blocks: [
    {
      id: 'the-problem',
      kind: 'pains',
      eyebrow: 'The Problem',
      heading: [{ text: 'Why most early-stage investing ' }, { text: 'is flying blind.', className: accent }],
      items: [
        {
          title: 'The Information Asymmetry Problem',
          body: 'You see a 20-slide deck and a 30-minute pitch. The founder has been living in this business for 2 years. The gap between what is presented and what is real is almost always significant. Without an operator inside the business before the term sheet, you are betting on conviction, not evidence.',
        },
        {
          title: 'The Post-Investment Execution Gap',
          body: 'Capital is easy. Execution after capital is where most early-stage investments fail. Founders who raised too early, burned too fast, or hired the wrong people. The investor finds out 18 months later when the runway is gone and the business has not moved.',
        },
        {
          title: 'The Deal Flow Quality Problem',
          body: 'Volume of deal flow is not the problem. Quality is. Most early-stage deal flow is undifferentiated. The signal-to-noise ratio is low. Finding companies that have real traction, real teams, and real operator depth is the hardest part of early-stage investing.',
        },
      ],
    },
    {
      id: 'the-advantage',
      kind: 'books',
      eyebrow: 'The Maxinor Advantage',
      heading: [{ text: 'Why investing alongside Maxinor ' }, { text: 'is different.', className: accent }],
      items: [
        {
          title: 'Operator-Validated Deal Flow',
          body: 'Every company we bring to investors has had a Maxinor operator inside the business. We see the real unit economics, the real team capacity, and the real execution speed before we write our own cheque. You benefit from that insight without doing the diligence yourself.',
          steps: [
            { name: 'Real unit economics', icon: Calculator },
            { name: 'Real team capacity', icon: Users },
            { name: 'Real execution speed', icon: Gauge },
            { name: 'Our own cheque', icon: BadgeCheck },
          ],
        },
        {
          title: 'Milestone-Linked Structure',
          body: 'Capital is released in tranches tied to execution milestones. This means lower risk at each stage, maintained accountability, and a natural exit ramp if milestones are not met. Founders are incentivised to deliver, not just raise.',
          steps: [
            { name: 'Capital in tranches', icon: Layers },
            { name: 'Execution milestones', icon: Flag },
            { name: 'Maintained accountability', icon: ClipboardCheck },
            { name: 'A natural exit ramp', icon: LogOut },
          ],
        },
        {
          title: 'Continued Operator Support',
          body: 'After investment, the Maxinor operator stays inside the business. This means the execution risk does not spike after capital enters. You are not betting on a founder figuring it out alone. You are betting on a founder plus an operator who has done it before.',
          steps: [
            { name: 'Capital enters', icon: Banknote },
            { name: 'The operator stays inside', icon: UserCheck },
            { name: 'Execution risk does not spike', icon: ShieldCheck },
            { name: 'A founder plus an operator', icon: Users },
          ],
        },
        {
          title: 'Network and Co-Invest Access',
          body: 'Access to all Maxinor deal flow before external syndication. Priority co-invest rights on follow-on rounds. Quarterly portfolio updates and direct founder access. Introduction to the Maxinor operator network as a strategic resource.',
          steps: [
            { name: 'Deal flow before syndication', icon: Inbox },
            { name: 'Priority co-invest rights', icon: Star },
            { name: 'Quarterly portfolio updates', icon: FileText },
            { name: 'The operator network', icon: Network },
          ],
        },
      ],
    },
    {
      id: 'investment-formats',
      kind: 'plans',
      eyebrow: 'Investment Formats',
      heading: [{ text: 'How to invest ' }, { text: 'alongside Maxinor.', className: accent }],
      // Stand-in photos, the same set as the Invest page, until the investor set is picked from a contact sheet.
      // Each label is taken from its own format's text.
      items: [
        {
          name: 'LP in the Maxinor Fund',
          meta: 'Pre-seed and seed',
          description:
            'Participate in our core vehicle investing in pre-seed and seed stage startups across our portfolio. Minimum ticket and structure available on request. Quarterly reporting and annual LP meeting.',
          photo: { src: '/images/photos/invest-city.webp', position: '50% 55%' },
        },
        {
          name: 'Syndicate and Co-Investment',
          meta: '₹10 Lakh per deal',
          description:
            'Direct co-invest alongside Maxinor in specific high-conviction deals. Minimum ticket: ₹10 Lakh per deal. All co-invest opportunities are operator-validated and IC-approved before reaching the syndicate.',
          photo: { src: '/images/photos/entry-free-partnership.webp', position: '58% 30%' },
        },
        {
          name: 'Strategic LP Partnership',
          meta: 'Terms by discussion',
          description:
            'For family offices and institutional investors seeking deeper access to the Maxinor operator network, priority deal flow, and portfolio support engagement. Structure and terms by discussion.',
          photo: { src: '/images/photos/bfsi-bank.webp', position: '50% 60%' },
        },
      ],
    },
  ],
  faq: {
    eyebrow: 'FAQ',
    heading: [{ text: 'Questions ' }, { text: 'from investors.', className: accent }],
    items: [
      {
        q: 'What types of investors does Maxinor work with?',
        a: 'We work with HNIs, family offices, angels, and institutional investors. The engagement depth varies: angels and HNIs typically co-invest in individual deals, while family offices and institutions often take LP positions or strategic partnerships.',
      },
      {
        q: 'How is Maxinor different from a traditional angel network or syndicator?',
        a: 'Most syndicators pass on deals they have evaluated from the outside. We only bring deals where a Maxinor operator has been inside the business. The diligence is real, not performed.',
      },
      {
        q: 'What sectors does Maxinor invest in?',
        a: 'D2C, Media, Healthcare, Education, BFSI, AI-native platforms, and Defence Tech. We back sectors where our operators have genuine domain depth.',
      },
      {
        q: 'What is the typical holding period?',
        a: 'We target exits in 4 to 7 years. Portfolio companies are typically preparing for Series A within 18 months of our investment and subsequent rounds within 3 to 4 years. Liquidity pathways include secondary sales, strategic acquisitions, and IPO.',
      },
      {
        q: 'How do I stay informed about portfolio performance?',
        a: 'All investors receive quarterly portfolio updates including financial performance, milestone achievement, and operator notes. Strategic LPs receive monthly updates and direct access to founders on request.',
      },
    ],
  },
  close: {
    eyebrow: 'Join the Network',
    heading: [{ text: 'The deal flow you have been looking for is inside the business, ' }, { text: 'not on the pitch deck.', className: accent }],
    body: 'Tell us about your investment mandate and we will tell you if Maxinor deal flow matches. The conversation is with an operator, not a fund manager.',
  },
};

/* ------------------------------------------------------------------ AI GCC */

const CAPABILITY_CENTRE: AudiencePageData = {
  id: 'capability-centre',
  audience: 'AI GCC',
  hero: {
    eyebrow: 'AI Global Capability Centre',
    headline: [{ text: "India's first operator-led " }, { text: 'AI Global Capability Centre.', className: accent }],
    body: 'Launch, scale, and operate your AI GCC with operator-led execution and AI-native infrastructure. We give global enterprises and ambitious Indian businesses a single partner to design and run a high-performance Global Capability Centre, built for how business moves today.',
    chips: ['Operator-Led', 'AI-Native', 'End-to-End', '90 Days to First Delivery'],
    primary: 'Build your AI GCC',
    secondary: { label: 'Our capabilities', href: '/capabilities' },
  },
  blocks: [
    {
      id: 'what-we-build',
      kind: 'audiences',
      eyebrow: 'What We Build',
      heading: [{ text: 'Building AI GCCs with operator precision ' }, { text: 'and execution excellence.', className: accent }],
      body: 'At Maxinor, our AI GCC offering helps global organisations design, launch, and scale high-performance Global Capability Centres. We integrate legal setup, talent acquisition, managed operations, compliance, and AI technology enablement into a single operator-led engagement, so you can focus on outcomes, not administration. With on-ground expertise and a 7-domain operator network, we help businesses build future-ready GCCs that deliver operational excellence, AI-led innovation, and measurable ROI.',
      items: [
        {
          label: 'For Global Enterprises',
          detail: 'Establish a fully operational AI GCC in India. Reduce cost, access deep talent, and accelerate delivery without sacrificing quality or control.',
          href: '/corporate',
        },
        {
          label: 'For Growth-Stage Ventures',
          detail: 'Build your engineering, AI, or ops capability in India with operator oversight, without the overhead of setting up a full entity from scratch.',
          href: '/startups',
        },
        {
          label: 'For Indian SMEs',
          detail: 'Scale your business functions, AI capabilities, and execution bandwidth through a structured GCC model designed for your stage.',
          href: '/sme',
        },
      ],
    },
    {
      id: 'gcc-services',
      kind: 'books',
      eyebrow: 'GCC Services',
      heading: [{ text: 'Eight capabilities. ' }, { text: 'One integrated engagement.', className: accent }],
      intro: 'Every GCC engagement covers the full lifecycle. Below is what that looks like in practice.',
      items: [
        {
          title: 'AI GCC Strategy & Transformation Roadmap',
          body: 'We define your AI GCC vision, assess readiness, identify high-impact use cases, and create a phased execution plan. Every engagement starts with a strategy that maps capability directly to business outcome.',
          steps: [
            { name: 'AI GCC vision', icon: Compass },
            { name: 'Readiness', icon: Gauge },
            { name: 'High-impact use cases', icon: Crosshair },
            { name: 'Phased execution plan', icon: MapIcon },
          ],
        },
        {
          title: 'Centre of Excellence (CoE) Enablement',
          body: 'We help you build CoEs that drive AI innovation, enable knowledge reuse, and accelerate capability sharing across global teams. From applied AI research to engineering delivery, your CoE becomes a strategic competitive asset.',
          steps: [
            { name: 'AI innovation', icon: Lightbulb },
            { name: 'Knowledge reuse', icon: Repeat },
            { name: 'Capability sharing', icon: Share2 },
            { name: 'A strategic competitive asset', icon: Trophy },
          ],
        },
        {
          title: 'Entity Setup, Legal & Compliance',
          body: 'End-to-end entity setup, regulatory compliance, infrastructure readiness, and operational governance to launch your AI GCC in India with full legal standing and no loose ends.',
          steps: [
            { name: 'Entity setup', icon: Building2 },
            { name: 'Regulatory compliance', icon: Scale },
            { name: 'Infrastructure readiness', icon: Server },
            { name: 'Full legal standing', icon: BadgeCheck },
          ],
        },
        {
          title: 'Talent Acquisition & Capability Building',
          body: 'We recruit, onboard, and develop high-performing AI, engineering, and operations teams aligned to your business goals. Talent is not just placed. It is built, retained, and held to outcomes.',
          steps: [
            { name: 'Recruit', icon: UserPlus },
            { name: 'Onboard', icon: DoorOpen },
            { name: 'Develop', icon: GraduationCap },
            { name: 'Held to outcomes', icon: Target },
          ],
        },
        {
          title: 'Delivery Management & Performance Governance',
          body: 'KPI tracking, SLA governance, and performance dashboards that ensure accountability and continuous improvement across your GCC operations from day one.',
          steps: [
            { name: 'KPI tracking', icon: ChartLine },
            { name: 'SLA governance', icon: ClipboardCheck },
            { name: 'Performance dashboards', icon: LayoutDashboard },
            { name: 'Continuous improvement', icon: TrendingUp },
          ],
        },
        {
          title: 'Risk, Security & Regulatory Compliance',
          body: 'Standardised risk frameworks, data security protocols, and AI governance structures embedded across all GCC operations. Compliance is built in from the start, not retrofitted later.',
          steps: [
            { name: 'Risk frameworks', icon: ShieldAlert },
            { name: 'Data security', icon: Lock },
            { name: 'AI governance', icon: Scale },
            { name: 'Compliance built in', icon: ShieldCheck },
          ],
        },
        {
          title: 'AI Technology & Process Automation',
          body: 'From DevOps and cloud enablement to agentic AI workflows and LLM integration, we equip your GCC with scalable, AI-native technology foundations that compound over time.',
          steps: [
            { name: 'DevOps and cloud', icon: Cloud },
            { name: 'Agentic AI workflows', icon: Bot },
            { name: 'LLM integration', icon: Plug },
            { name: 'AI-native foundations', icon: Blocks },
          ],
        },
        {
          title: 'Ongoing Optimisation & Strategic Scaling',
          body: 'Continuous performance monitoring, identification of optimisation opportunities, and structured support for capability expansion and geographic scale-up as your GCC matures.',
          steps: [
            { name: 'Performance monitoring', icon: Activity },
            { name: 'Optimisation opportunities', icon: SlidersHorizontal },
            { name: 'Capability expansion', icon: Layers },
            { name: 'Geographic scale-up', icon: Globe },
          ],
        },
      ],
    },
    {
      id: 'why-maxinor',
      kind: 'reasons',
      eyebrow: 'Why Maxinor',
      heading: [{ text: 'What makes our GCC model ' }, { text: 'different.', className: accent }],
      intro: 'Most GCC providers are consultants who hand over a report. We are operators who stay and deliver.',
      label: 'AI GCC',
      items: [
        {
          title: 'Operator-Led, Not Consulting-Led',
          body: 'Every GCC engagement is led by operators who have built and run functions inside real businesses. Not consultants who have only advised. Accountability is embedded from day one, not added as a contractual footnote.',
        },
        {
          title: 'AI-Native from the Ground Up',
          body: 'We do not bolt AI onto existing operations. Every GCC we design is architected with AI at the core: intelligent workflows, automated reporting, agentic process layers, and AI-assisted talent functions from the start.',
        },
        {
          title: 'Full-Lifecycle GCC Management',
          body: 'From location strategy and entity setup through talent, operations, governance, and scale-up, we manage the complete GCC lifecycle. One partner accountable from day one to steady state.',
        },
        {
          title: 'Domain-Aligned Operating Models',
          body: 'Our GCC frameworks are tailored for BFSI, Healthcare, D2C, Media, SaaS, and more. Each model aligns talent, compliance, and operating rhythm to your sector, not a generic off-the-shelf playbook.',
        },
        {
          title: '90 Days to First Delivery',
          body: 'Using tested playbooks, governance models, and operational accelerators, we compress GCC setup timelines and reduce execution risk. Most engagements reach first delivery within 90 days of kickoff.',
        },
      ],
      stats: [
        { value: '90 Days', label: 'To First Delivery' },
        { value: '5 Sectors', label: 'Sector Coverage' },
        { value: 'Operator-Led', label: 'Execution Model' },
      ],
    },
  ],
  // Also the page's FAQ structured data.
  faq: {
    eyebrow: 'Common Questions',
    heading: [{ text: 'Frequently asked ' }, { text: 'questions.', className: accent }],
    items: [
      {
        q: 'What is a Global Capability Centre (GCC)?',
        a: 'A Global Capability Centre (GCC) is a dedicated offshore or nearshore unit set up by a company to deliver specific business functions such as technology, operations, finance, or analytics. India is the top destination for GCCs globally due to its deep talent pool and cost advantage.',
      },
      {
        q: 'What does Maxinor offer for AI GCC setup in India?',
        a: 'Maxinor provides end-to-end AI GCC setup including strategy and roadmap, entity setup and legal compliance, talent acquisition, Centre of Excellence enablement, delivery management, AI technology integration, and ongoing optimisation. All engagements are operator-led, not consulting-led.',
      },
      {
        q: 'How long does it take to set up a GCC with Maxinor?',
        a: 'Most Maxinor GCC engagements reach first delivery within 90 days of kickoff using tested playbooks, governance models, and operational accelerators that compress setup timelines and reduce execution risk.',
      },
      {
        q: 'Which sectors does Maxinor support for GCC setup?',
        a: 'Maxinor supports GCC setup across BFSI, Healthcare, D2C and Consumer, Media and Content, SaaS, and more. Each operating model is tailored to the sector rather than using a generic off-the-shelf playbook.',
      },
      {
        q: 'Who should consider an AI GCC in India?',
        a: 'Global enterprises looking to reduce costs and access deep AI and engineering talent, growth-stage Ventures building tech or operations capability without full entity overhead, and Indian SMEs wanting to scale business functions through a structured GCC model.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'Ready to build ' }, { text: 'your AI GCC?', className: accent }],
    body: 'Whether you are setting up from scratch or optimising an existing capability centre, the conversation starts with an operator, not a sales deck.',
  },
};

/* ------------------------------------------------------------------ Venture Investment */

const INVESTMENT: AudiencePageData = {
  id: 'investment',
  audience: 'Venture Investment',
  compass: { points: ROUTES, here: 'Invest' },
  hero: {
    eyebrow: 'Venture Investment',
    headline: [{ text: 'Capital that follows conviction. ' }, { text: 'Not pitch decks.', className: accent }],
    body: 'Maxinor does not write cheques based on slides. Every investment is preceded by operator engagement. We see the business from the inside before capital enters the room. That is why our conviction is real and our terms are founder-aligned.',
    chips: ['Operator-Validated', 'Milestone-Linked', 'Pre-seed to Pre-Series A'],
    primary: 'Apply for Investment',
    secondary: { label: 'Start with Venture Scale', href: '/scale' },
  },
  blocks: [
    {
      id: 'the-problem',
      kind: 'pains',
      eyebrow: 'The Problem',
      heading: [{ text: 'Traditional VC is broken ' }, { text: 'for most Indian founders.', className: accent }],
      items: [
        {
          title: 'The Information Asymmetry Problem',
          body: 'VCs see curated decks and 30-minute pitches. They have no way to assess execution capacity, team depth, or operational reality. This leads to overvalued early rounds, misaligned expectations, and founders who raise capital before they are ready to deploy it.',
        },
        {
          title: 'The Milestone Mismatch',
          body: 'Time-based capital tranches create perverse incentives. Founders spend money on schedule rather than on results. Milestones get negotiated rather than achieved. Maxinor links every tranche to real execution outcomes.',
        },
        {
          title: 'The Advisory Vacuum',
          body: 'Most investors show up for board meetings and introductions. When operations break, when key people leave, when growth stalls, there is no operator in the room who can actually fix the problem. Capital without execution support is just pressure without relief.',
        },
      ],
    },
    {
      id: 'investment-parameters',
      rail: 'Parameters',
      kind: 'books',
      eyebrow: 'Investment Parameters',
      heading: [{ text: 'What we back ' }, { text: 'and how we structure it.', className: accent }],
      items: [
        {
          title: 'Investment Stage',
          body: 'Pre-seed, Seed, and Pre-Series A. Venture between ₹1 Cr–₹20 Cr ARR with clear product-market fit evidence.',
          steps: [
            { name: 'Pre-seed', icon: Sprout },
            { name: 'Seed', icon: TrendingUp },
            { name: 'Pre-Series A', icon: Rocket },
            { name: '₹1 Cr–₹20 Cr ARR', icon: ChartLine },
          ],
        },
        {
          title: 'Ticket Size',
          body: '₹25 Lakh to ₹3 Cr. Deployed in milestone-linked tranches. Staged deployment reduces founder dilution and maintains execution accountability.',
          steps: [
            { name: '₹25 Lakh to ₹3 Cr', icon: Banknote },
            { name: 'Milestone-linked tranches', icon: Layers },
            { name: 'Less founder dilution', icon: ShieldCheck },
            { name: 'Execution accountability', icon: Target },
          ],
        },
        {
          title: 'Sectors',
          body: 'D2C, Media, Healthcare, Education, BFSI, AI-native platforms, and Defence Tech. We back sectors where our operators have domain depth.',
          steps: [
            { name: 'D2C and Media', icon: ShoppingBag },
            { name: 'Healthcare and Education', icon: Stethoscope },
            { name: 'BFSI, AI-native and Defence Tech', icon: Landmark },
            { name: 'Operator domain depth', icon: BadgeCheck },
          ],
        },
        {
          title: 'Capital Structure',
          body: 'Equity with milestone-linked tranches. SAFE notes for pre-revenue. Convertible structures for bridge rounds. Co-invest available for HNIs and family offices.',
          steps: [
            { name: 'Equity in tranches', icon: Layers },
            { name: 'SAFE notes', icon: FileText },
            { name: 'Convertible structures', icon: Repeat },
            { name: 'Co-invest', icon: Users },
          ],
        },
      ],
    },
    {
      id: 'how-we-invest',
      kind: 'course',
      eyebrow: 'How We Invest',
      heading: [{ text: 'Operator first. ' }, { text: 'Capital follows.', className: accent }],
      steps: [
        {
          phase: 'Operator Engagement',
          detail:
            'Before capital enters the picture, a Maxinor operator works with the founding team. We see the business from the inside: real unit economics, real team capacity, real execution speed.',
        },
        {
          phase: 'Execution Validation',
          detail:
            'We review cohort data, CAC/LTV, burn rate, and 90-day milestone performance. The investment thesis is built on operational evidence, not projected numbers.',
        },
        {
          phase: 'Investment Committee',
          detail: 'Our IC reviews operator notes, domain context, capital efficiency, and milestone roadmap. Approval happens within 2 weeks of IC submission.',
        },
        {
          phase: 'Capital and Continued Execution',
          detail: 'Capital is released in tranches tied to milestones. The operator stays embedded, ensuring the investment compounds with execution.',
        },
      ],
    },
    {
      id: 'lp-and-co-invest',
      rail: 'LP and co-invest',
      kind: 'books',
      eyebrow: 'LP and Co-invest',
      heading: [{ text: 'Invest ' }, { text: 'alongside Maxinor.', className: accent }],
      items: [
        {
          title: 'For HNIs and Family Offices',
          body: 'Co-invest in operator-vetted deals. All LP opportunities are reviewed by the Maxinor IC before syndication. Minimum ticket: ₹10 Lakh per deal. Quarterly portfolio updates.',
          steps: [
            { name: 'Operator-vetted deals', icon: BadgeCheck },
            { name: 'Reviewed by the Maxinor IC', icon: ClipboardCheck },
            { name: '₹10 Lakh per deal', icon: Banknote },
            { name: 'Quarterly portfolio updates', icon: FileText },
          ],
        },
        {
          title: 'For Institutional Investors',
          body: 'Strategic LP access to the Maxinor Operator Network, priority co-invest rights, and deal flow visibility across sectors. Reach out to discuss LP terms.',
          steps: [
            { name: 'The Maxinor Operator Network', icon: Network },
            { name: 'Priority co-invest rights', icon: Star },
            { name: 'Deal flow visibility', icon: Eye },
            { name: 'LP terms', icon: Handshake },
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: 'FAQ',
    heading: [{ text: 'Questions ' }, { text: 'from founders.', className: accent }],
    items: [
      {
        q: 'Do I need to be a Maxinor portfolio company to raise?',
        a: 'Yes. We only invest in companies where we have had prior operator engagement. This ensures our conviction is real and our terms are genuinely founder-aligned.',
      },
      {
        q: 'How long does the investment process take?',
        a: 'From IC submission to term sheet is typically 2 weeks. From first operator engagement to investment decision is typically 2 to 4 months depending on engagement depth.',
      },
      {
        q: 'What is the typical equity stake?',
        a: 'Between 3% and 8% depending on the stage, ticket size, and depth of operator engagement. We structure to minimise dilution while maintaining alignment.',
      },
      {
        q: 'Can I raise from other investors alongside Maxinor?',
        a: 'Yes. We encourage founders to build a cap table with strategic angels and domain experts alongside Maxinor. We often help with introductions.',
      },
      {
        q: 'What happens if I miss a milestone?',
        a: 'We work with you to diagnose why and reset. Milestones are not trip wires. They are alignment tools. A missed milestone triggers an operator-led diagnostic, not a punitive clause.',
      },
    ],
  },
  close: {
    eyebrow: 'Get Started',
    heading: [{ text: 'Operator engagement comes ' }, { text: 'before capital.', className: accent }],
    body: 'If you are a founder considering Maxinor investment, the first step is an operator conversation. Tell us about your business and we will tell you if there is a fit.',
  },
};

export const AUDIENCE_PAGES: Record<string, AudiencePageData> = typesetAll({
  startups: VENTURES,
  sme: SME,
  corporate: CORPORATE,
  investors: INVESTORS,
  'capability-centre': CAPABILITY_CENTRE,
  investment: INVESTMENT,
});
