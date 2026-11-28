'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Bot, ChartLine, Megaphone, PackageCheck, Target, Users } from 'lucide-react';
import type { Card } from '@/components/home/capabilitySteps';
import { BookStage, CapabilityColumns, Tile, type GroupDetail, type Scrub } from '@/components/home/HomeBento';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { ClosingEnquiry, META, PageHero, PRIMARY, QuoteGrid, ReadingList } from '@/components/inner/InnerSections';
import { CountUp } from '@/components/motion/CountUp';
import { HoldBar } from '@/components/motion/HoldBar';
import { Reveal } from '@/components/motion/Reveal';
import { useTurning } from '@/components/motion/useTurning';
import { SETTLE } from '@/lib/motion';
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

// The page's copy follows the Website Content Refresh draft (17 Nov 2026), still under partner review.

// The three engines.
const GROUP_DETAIL: Record<string, GroupDetail> = {
  build: {
    description: 'Design, build and transform AI-first products, technology and businesses.',
    href: '/build',
    cta: 'See Venture Build',
  },
  scale: {
    description: 'Accelerate revenue, operations, customer experience and the organisation behind them.',
    href: '/scale',
    cta: 'See Venture Scale',
  },
  invest: {
    description: 'Deploy capital, deal expertise and strategic partnerships for long-term value.',
    href: '/invest',
    cta: 'See Venture Invest',
  },
};

// Engagement by company stage: the four revenue stages the partners mapped their strengths to.
const STAGES = [
  { name: 'Early', revenue: '₹1 to 10 Cr', lead: ['Zero-to-one builds', 'MVPs', 'Founding teams', 'First go-to-market', 'Legal set-up'] },
  { name: 'Growth', revenue: '₹10 to 50 Cr', lead: ['GTM and CX scale-up', 'D2C brand building', 'Org design', 'B2B marketplaces'] },
  { name: 'Scale', revenue: '₹50 to 100 Cr', lead: ['Private label', 'Omnichannel', 'BPO and service operations', 'Capital raising'] },
  { name: 'Enterprise', revenue: '₹100 Cr+', lead: ['Category P&L', 'Platform modernisation', 'Partner ecosystems', 'M&A', 'Governance'] },
];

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
  { title: 'Discover', body: 'Understand the business, the market and the real problem, not the symptom.' },
  { title: 'Diagnose', body: 'A 30-day Venture Sprint on your scaling blockers.' },
  { title: 'Plan', body: 'A roadmap with milestones, owners, timelines and capital triggers.' },
  { title: 'Embed', body: 'Operators join your team, not your advisory board.' },
  { title: 'Execute', body: 'Weekly delivery, clear ownership and measurable output.' },
  { title: 'Scale', body: 'Milestone-linked capital and Series A readiness.' },
];

const STATS = [
  { value: '15', label: 'sectors' },
  { value: '30', label: 'days to a roadmap' },
  { value: '3', label: 'engagement models' },
  { value: '₹100+ Cr', label: 'ARR built by Maxinor operators' },
];

const RAIL: RailStop[] = [
  { id: 'top', label: 'Capabilities' },
  { id: 'what-brings-founders', label: 'What brings founders', dark: true },
  { id: 'capabilities', label: 'The capabilities' },
  { id: 'by-stage', label: 'By company stage' },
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

// Engagement by company stage. The four stages stand as bars rising with revenue; picking one turns its bar orange,
// slides the marker over and crossfades in where our operators lead at that stage. While on screen it turns through
// the stages by itself, like the Home hero, so the bars light up from Early to Enterprise; the pointer pauses it.
const STAGE_HOLD_MS = 3500;

function StageSelector() {
  const ref = useRef<HTMLDivElement>(null);
  const { index: active, turn, pick: setActive, holdProps, turning, holdMs } = useTurning({ count: STAGES.length, holdMs: STAGE_HOLD_MS, ref });
  return (
    <section aria-label="Engagement by company stage" className="border-t border-navy/10 bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow="Engagement by company stage" parts={[{ text: 'Who leads ' }, { text: 'at your stage.', className: 'text-brand' }]}>
          <p className="text-pretty text-base font-light leading-relaxed text-grey">
            Our partners have mapped their strengths to four revenue stages, so founders can see who leads at theirs.
          </p>
        </SectionHeader>

        <Reveal>
        <div ref={ref} {...holdProps} className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
          {/* The stages, as bars rising with revenue */}
          <div role="group" aria-label="Pick your revenue stage" className="grid grid-cols-2 gap-1.5 rounded-2xl border border-navy/[0.08] bg-white p-1.5 sm:grid-cols-4">
            {STAGES.map((stage, i) => (
              <button
                key={stage.name}
                type="button"
                aria-pressed={active === i}
                aria-controls="stage-detail"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="press group relative flex flex-col rounded-xl text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span
                  aria-hidden="true"
                  className="relative flex h-28 items-end overflow-hidden rounded-xl bg-[#EFF1F3] px-3 sm:h-40 lg:h-auto lg:min-h-40 lg:flex-1"
                  style={{ backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.14) 1px, transparent 1.3px)', backgroundSize: '14px 14px' }}
                >
                  <span
                    className={cn(
                      'block w-full rounded-t-lg transition-colors duration-300',
                      active === i ? 'bg-brand' : 'bg-navy/80 group-hover:bg-navy',
                    )}
                    style={{ height: `${28 + i * 22}%` }}
                  />
                </span>
                {active === i && <motion.span aria-hidden="true" layoutId="stage-marker" transition={SETTLE} className="absolute inset-x-3 top-0 z-10 h-0.5 bg-brand" />}
                {active === i && turning && <HoldBar turn={turn} holdMs={holdMs} className="inset-x-3 bottom-1.5" />}
                <span className="px-3 pb-3 pt-3">
                  <span className={cn(META, 'block text-navy/55')}>{stage.name}</span>
                  <span className={cn('mt-1 block font-display text-[17px] font-medium leading-tight tracking-tight tabular-nums transition-colors duration-300', active === i ? 'text-brand' : 'text-navy')}>
                    {stage.revenue}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* Where our operators lead at the picked stage. Every version shares one cell, so swapping never jumps. */}
          <div id="stage-detail" role="region" aria-live="polite" className="grid rounded-2xl border border-navy/[0.08] bg-white p-6 sm:p-8">
            {STAGES.map((stage, i) => (
              <div key={stage.name} className={cn('col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ease-out', active === i ? 'opacity-100' : 'invisible opacity-0')}>
                <p className={cn(META, 'text-navy/55')}>
                  {stage.name} · {stage.revenue}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight">Where our operators lead</h3>
                <ul className="mt-5 border-t border-navy/10">
                  {stage.lead.map((item) => (
                    <li key={item} className="flex items-start gap-3 border-b border-navy/[0.06] py-2.5 text-sm text-navy/80">
                      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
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
          eyebrow="The operator platform"
          headline={[{ text: 'What Maxinor can ' }, { text: 'specifically', className: 'text-brand' }, { text: ' do for you.' }]}
          body="We are not an advisory firm, and we do not sell slide decks. We embed operators in your problem and hold them to the same milestones as you."
          primary={{ label: 'See capabilities', href: '#capabilities' }}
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
          <SectionHeader eyebrow="Three engines" parts={[{ text: 'Build. Scale. ' }, { text: 'Invest.', className: 'text-brand' }]}>
            <p className="text-pretty text-base font-light leading-relaxed text-grey">Every capability is led by a named operator, accountable to your milestones.</p>
          </SectionHeader>
          <CapabilityColumns detail={GROUP_DETAIL} />
        </div>
      </section>

      <div id="by-stage" className="scroll-mt-16">
        <StageSelector />
      </div>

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
        body="A 30-minute conversation. No pitch deck, no NDA. We respond within 24 hours."
        bordered={false}
      />
    </div>
  );
}
