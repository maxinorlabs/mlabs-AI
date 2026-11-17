'use client';

import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Bot, ChartLine, Megaphone, PackageCheck, Target, Users } from 'lucide-react';
import type { Card } from '@/components/home/capabilitySteps';
import { BookStage, CapabilityColumns, Tile, type GroupDetail, type Scrub } from '@/components/home/HomeBento';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { ClosingEnquiry, META, PageHero, PRIMARY, QuoteGrid, ReadingList } from '@/components/inner/InnerSections';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';
import { scrollToElement } from '@/lib/smooth-scroll';
import { cn } from '@/lib/utils';

// The Capabilities page, built from the approved Home sections: the opening with the operator platform as a flip book,
// what brings founders to us on the navy grid, the capability tiles in their three groups, how the work runs as a
// reading list with the figures under it, and the closing enquiry. The words are the page's own.

// The operator platform: the capability domains, turning over onto the outcome they feed into.
const PLATFORM: Card[] = [
  { name: 'AI & Tech', icon: Bot },
  { name: 'People & Org', icon: Users },
  { name: 'Revenue', icon: ChartLine },
  { name: 'Product', icon: PackageCheck },
  { name: 'Brand & D2C', icon: Megaphone },
  { name: 'Your Business Outcome', icon: Target },
];
const PlatformBook = (scrub: Scrub) => <BookStage {...scrub} cards={PLATFORM} />;

const GROUP_DETAIL: Record<string, GroupDetail> = {
  build: {
    description: 'Capabilities that design, develop and transform products, technologies and businesses.',
    href: '/build',
    cta: 'See Venture Build',
  },
  scale: {
    description: 'Capabilities that accelerate commercial growth, operational excellence and organizational performance.',
    href: '/scale',
    cta: 'See Venture Scale',
  },
  invest: {
    description: 'Capabilities that deploy capital, expertise and strategic partnerships to create long-term value.',
    href: '/invest',
    cta: 'See Venture Invest',
  },
};

const PROBLEMS = [
  "My ARR has been stuck at ₹3 Cr for 8 months. I don't know what's blocking it.",
  'I have a sales team but no repeatable process. Every deal runs on founder effort.',
  "I need to raise Series A in 6 months and my metrics aren't investor-ready.",
  "Our AI is live but it hasn't moved a single business number.",
  'I need a CMO, a CTO, and a CFO. I can only afford one.',
  'We are growing 3x but losing money on every order. Unit economics are broken.',
  'Our FinTech product is live but compliance is still a black box for us.',
  "My founding team can't run a 50-person company. The org is starting to break.",
].map((quote) => `"${quote}"`);

const STEPS = [
  { title: 'Discover', body: 'Understand your business, market, and the real problem. Not the symptom.' },
  { title: 'Diagnose', body: "30-day Venture Sprint: hands-on diagnosis of what's blocking scale." },
  { title: 'Plan', body: 'Tailored execution roadmap with milestones, owners, timelines, and capital triggers.' },
  { title: 'Embed', body: 'Operator(s) go in, not as advisors but as your team. Accountable, not adjacent.' },
  { title: 'Execute', body: 'Measurable work done week by week, with clear accountability and output metrics.' },
  { title: 'Scale', body: 'Milestone-linked capital + Series A preparation. Growth that compounds.' },
];

const STATS = [
  { value: '6', label: 'Sectors covered' },
  { value: '30', label: 'days to your roadmap' },
  { value: '3', label: 'Engagement models' },
  { value: '₹100+ Cr', label: 'ARR built by our operators' },
];

const RAIL: RailStop[] = [
  { id: 'top', label: 'Capabilities' },
  { id: 'what-brings-founders', label: 'What brings founders', dark: true },
  { id: 'capabilities', label: 'The capabilities' },
  { id: 'how-we-work', label: 'How we work', dark: true },
  { id: 'get-started', label: "Let's talk" },
];

function PlatformVisual() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex animate-fade [animation-delay:200ms]">
      <Tile
        item={{ name: 'One accountable operator team. Multiple capability domains.', tagline: 'Your business in the centre.' }}
        still={!!reduceMotion}
        column={0}
        drawing={PlatformBook}
        panelClass="h-72 shrink-0 sm:h-80 lg:h-[min(calc(100svh-17rem),26rem)]"
      />
    </div>
  );
}

// A link to the closing enquiry that glides there, as the reading panel's button does.
function ToEnquiry({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#get-started"
      onClick={(event) => {
        const target = document.getElementById('get-started');
        if (!target) return;
        event.preventDefault();
        scrollToElement(target);
      }}
      className={PRIMARY}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

export function CapabilitiesOverview() {
  // Home's group labels link here as /capabilities#build and so on. The columns render on the client, so on arrival
  // the page waits a frame for them to be laid out, then jumps straight there, below the header.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (!target) return;
      // Measured by layout offsets, which ignore the column's entrance shift.
      let top = 0;
      for (let el: HTMLElement | null = target; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      window.scrollTo({ top: top - 64, behavior: 'auto' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={RAIL} />
      <div id="top">
        <PageHero
          label="Capabilities"
          eyebrow="The Operator Platform"
          headline={[{ text: 'What Maxinor can ' }, { text: 'specifically', className: 'text-brand' }, { text: ' do for you.' }]}
          body="Not advisory. Not a deck. Embedded operator capability built around your problem, with milestone accountability."
          primary={{ label: 'See Capabilities', href: '#capabilities' }}
          secondary={{ label: 'How we engage', href: '#how-we-work' }}
          visual={<PlatformVisual />}
        />
      </div>

      <div id="what-brings-founders" className="scroll-mt-16">
        <QuoteGrid
          eyebrow="What Brings Founders to Us"
          heading={[{ text: 'You have traction. ' }, { text: 'Here is where scaling gets hard.', className: 'text-brand' }]}
          items={PROBLEMS}
        >
          <Reveal className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-pretty text-base font-light leading-relaxed text-warm-white/70">
              If any of these sound familiar, you&apos;re in the right place.
            </p>
            <div className="shrink-0">
              <ToEnquiry>Start a conversation</ToEnquiry>
            </div>
          </Reveal>
        </QuoteGrid>
      </div>

      <section id="capabilities" aria-label="The capabilities" className="scroll-mt-16 bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeader
            eyebrow="The T-Shape Advantage"
            parts={[{ text: 'Six sectors. One operator team. ' }, { text: 'Your entire business covered.', className: 'text-brand' }]}
          />
          <CapabilityColumns detail={GROUP_DETAIL} />
        </div>
      </section>

      <div id="how-we-work" className="scroll-mt-16">
        <ReadingList
          eyebrow="How Capability Becomes Delivery"
          heading={[{ text: 'How we ' }, { text: 'actually work.', className: 'text-brand' }]}
          intro="Not a proposal. Not a retainer. A structured operating model with milestone accountability."
          items={STEPS}
          label="How we work"
        >
          {/* The figures behind the model, as ruled cells */}
          <Reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-navy px-5 py-6 sm:px-6 sm:py-7">
                <p className="whitespace-nowrap font-display text-[clamp(28px,7vw,44px)] font-medium leading-none tracking-tight text-brand tabular-nums lg:text-[clamp(32px,3vw,44px)]">
                  <CountUp value={stat.value} />
                </p>
                <p className={cn(META, 'mt-3 text-warm-white/60')}>{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </ReadingList>
      </div>

      <ClosingEnquiry
        eyebrow="Let's Talk"
        heading={[{ text: 'Not sure which capability ' }, { text: 'fits your stage?', className: 'text-brand' }]}
        body="We'll spend 30 minutes with you. No pitch deck. No NDAs. Just an honest conversation about what you're building and where we might fit."
        note="We respond to every inquiry within 24 hours."
        bordered={false}
      />
    </div>
  );
}
