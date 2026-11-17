'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ITEMS, Tile } from '@/components/home/HomeBento';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { ClosingEnquiry, Faq, META, PageHero, PainGrid, PlanStack } from '@/components/inner/InnerSections';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { Reveal } from '@/components/motion/Reveal';
import { RouteCompass } from '@/components/page/Paper';
import { PLAY_THROUGH, SETTLE, STAGGER } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { VENTURE_PAGES, type VenturePageData } from './venturePages';

// One route page (Venture Build, Scale or Invest), built from the approved Home sections: the opening with the
// compass pointing at this route, the navy grid of problems, the route's capabilities as Home's flip-book tiles, how the
// work runs, the questions and the closing enquiry. Each page's words live in venturePages.ts.

/* ------------------------------------------------------------------ the capabilities on this route */

// Each capability as its Home tile, under the live page's own title, with what it covers listed beneath.
function Engines({ page }: { page: VenturePageData }) {
  const reduceMotion = useReducedMotion();
  const { engines } = page;
  return (
    <section aria-label={engines.eyebrow} className="bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={engines.eyebrow} parts={engines.heading} />
        <div className={cn('grid gap-8 md:grid-cols-2 lg:gap-5', engines.items.length > 2 && 'lg:grid-cols-3')}>
          {engines.items.map((engine, i) => {
            const home = ITEMS.find((item) => item.href === engine.href);
            return (
              <Reveal key={engine.href} delay={i * STAGGER} className="flex flex-col">
                <div className="flex">
                  <Tile item={{ name: engine.title, tagline: home?.tagline ?? '', href: engine.href }} still={!!reduceMotion} column={i} tall />
                </div>
                <ul className="mt-5 border-t border-navy/10">
                  {engine.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 border-b border-navy/[0.06] py-2.5 text-sm leading-snug text-navy/80">
                      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Build's course */

type Course = Extract<VenturePageData['process'], { kind: 'course' }>;

// The phases along one line that draws itself once, at the pace of a panel playing through, each phase lighting as the
// line reaches it. Pointing at a phase rings it. Across the page on laptops, down a spine on phones.
function CourseLine({ course }: { course: Course }) {
  const list = useRef<HTMLOListElement>(null);
  const inView = useInView(list, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const drawn = inView || !!reduceMotion;
  const [active, setActive] = useState<number | null>(null);
  const last = course.steps.length - 1;

  return (
    <section aria-label={course.eyebrow} className="relative overflow-clip bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
      <NavyBackdrop />
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={course.eyebrow} parts={course.heading} />
        <motion.ol
          ref={list}
          layoutRoot
          onMouseLeave={() => setActive(null)}
          className="relative grid gap-8 before:absolute before:inset-y-0 before:left-2 before:w-px before:bg-white/15 lg:grid-cols-5 lg:gap-6 lg:before:hidden"
        >
          {/* The track across the page, and the line that draws along it */}
          <span aria-hidden="true" className="absolute inset-x-0 top-2 hidden h-px bg-white/15 lg:block" />
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: drawn ? 1 : 0 }}
            transition={reduceMotion ? { duration: 0 } : PLAY_THROUGH}
            className="absolute inset-x-0 top-2 hidden h-px origin-left bg-brand lg:block"
          />
          {course.steps.map((step, i) => (
            <li
              key={step.phase}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group relative pl-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:pl-0"
            >
              <span className="absolute left-0 top-0 block size-4 lg:relative lg:mb-6">
                <span
                  aria-hidden="true"
                  style={{ transitionDelay: drawn && !reduceMotion ? `${(PLAY_THROUGH.duration ?? 0) * (i / last)}s` : '0s' }}
                  className={cn(
                    'absolute inset-0 rounded-full border-2 border-brand transition-colors duration-300 ease-out',
                    drawn ? 'bg-brand' : 'bg-navy',
                  )}
                />
                {active === i && <motion.span aria-hidden="true" layoutId="course-ring" transition={SETTLE} className="absolute -inset-1.5 z-10 rounded-full border border-brand" />}
              </span>
              <p className={cn(META, 'mb-2 tabular-nums text-warm-white/60')}>{step.timeline}</p>
              <h3
                className={cn(
                  'font-display text-2xl font-medium leading-tight tracking-tight transition-colors duration-300',
                  active === i ? 'text-brand' : 'text-warm-white',
                )}
              >
                {step.phase}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-warm-white/70">{step.detail}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the page */

export function VenturePage({ id }: { id: string }) {
  const page = VENTURE_PAGES[id];
  const { hero, process } = page;
  // A plan picked on its card is carried into the enquiry.
  const [interest, setInterest] = useState(page.name);
  const processId = process.kind === 'course' ? 'the-process' : 'engagement-models';

  const rail: RailStop[] = [
    { id: 'top', label: page.name },
    { id: 'the-problem', label: page.pains.eyebrow, dark: true },
    { id: 'what-we-cover', label: page.engines.eyebrow },
    { id: processId, label: process.eyebrow, dark: true },
    { id: 'questions', label: 'Common questions' },
    { id: 'get-started', label: 'Get started' },
  ];

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={rail} />
      <div id="top">
        <PageHero
          label={page.name}
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          body={hero.body}
          chips={hero.chips}
          primary={{ label: hero.primary, href: '#get-started' }}
          secondary={hero.secondary}
          visual={
            // Room either side for the route labels, which sit just outside the compass ring
            <div className="flex animate-fade justify-center px-[12%] pt-8 [animation-delay:200ms] lg:pt-0">
              <RouteCompass here={page.route} className="w-full max-w-sm lg:max-w-[min(100%,52svh,26rem)]" />
            </div>
          }
        />
      </div>
      <div id="the-problem" className="scroll-mt-16">
        <PainGrid {...page.pains} />
      </div>
      <div id="what-we-cover" className="scroll-mt-16">
        <Engines page={page} />
      </div>
      <div id={processId} className="scroll-mt-16">
        {process.kind === 'course' ? <CourseLine course={process} /> : <PlanStack {...process} onPick={setInterest} />}
      </div>
      <div id="questions" className="scroll-mt-16">
        <Faq {...page.faq} name={`faq-${page.route}`} />
      </div>
      <ClosingEnquiry {...page.close} interest={interest} />
    </div>
  );
}
