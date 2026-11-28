'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BookStage, Tile, type Scrub } from '@/components/home/HomeBento';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { VelocityMarquee } from '@/components/home/VelocityMarquee';
import {
  CapabilityTiles,
  ClosingEnquiry,
  CourseLine,
  Faq,
  InkGrid,
  META,
  PageHero,
  PainGrid,
  PlanStack,
  ReadingList,
} from '@/components/inner/InnerSections';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';
import { RouteCompass } from '@/components/page/Paper';
import { STAGGER } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { AUDIENCE_PAGES, AUDIENCES, type AudiencePageData, type Block } from './audiencePages';

// One audience page (Ventures, SME, Corporate, Investors or the AI GCC, and Venture Investment), built from the approved Home sections: the
// opening with the compass pointing at this audience, then the page's own sections in order, each one a shared
// pattern (the navy grid, flip-book tiles, the course, the stack of photo cards, the reading list), then the questions
// and the closing enquiry. Each page's words live in audiencePages.ts.

type Of<K extends Block['kind']> = Extract<Block, { kind: K }>;

// Each card's flip book, made once per page at load, so a tile never sees a new component type and remounts.
const BOOKS: Record<string, ((scrub: Scrub) => React.ReactElement)[]> = Object.fromEntries(
  Object.values(AUDIENCE_PAGES).flatMap((page) =>
    page.blocks
      .filter((block): block is Of<'books'> => block.kind === 'books')
      .map((block) => [
        `${page.id}/${block.id}`,
        block.items.map((item) => {
          const Book = (scrub: Scrub) => <BookStage {...scrub} cards={item.steps} />;
          return Book;
        }),
      ]),
  ),
);

/* ------------------------------------------------------------------ flip-book tiles */

const BOOK_COLUMNS: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4', 8: 'sm:grid-cols-2 lg:grid-cols-4' };

// The cards as the Home tiles, each holding a flip book of four steps named in its own text.
function BookTiles({ page, block }: { page: AudiencePageData; block: Of<'books'> }) {
  const reduceMotion = useReducedMotion();
  const books = BOOKS[`${page.id}/${block.id}`];
  const columns = ({ 2: 2, 3: 3 } as Record<number, number>)[block.items.length] ?? 4;
  return (
    <section aria-label={block.eyebrow} className="bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={block.eyebrow} parts={block.heading}>
          {block.intro && <p className="text-pretty text-base font-light leading-relaxed text-grey">{block.intro}</p>}
        </SectionHeader>
        <div className={cn('grid gap-4 lg:gap-5', BOOK_COLUMNS[block.items.length] ?? 'lg:grid-cols-3')}>
          {block.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % columns) * STAGGER} className="flex">
              <Tile item={{ name: item.title, tagline: item.body }} still={!!reduceMotion} column={i % columns} drawing={books[i]} tall autoplay={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ who the AI GCC is for */

// What the AI GCC builds, on the navy grid: the offer, then who it is for as ruled cells, each leading to that
// audience's page.
function Audiences({ block }: { block: Of<'audiences'> }) {
  return (
    <InkGrid eyebrow={block.eyebrow} heading={block.heading}>
      <Reveal>
        <p className="mb-10 max-w-3xl text-pretty text-base font-light leading-relaxed text-warm-white/70">{block.body}</p>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 md:grid-cols-3">
          {block.items.map((item) => (
            <li key={item.href} className="flex bg-navy">
              <Link
                href={item.href}
                className="press group flex w-full flex-col px-6 py-7 transition duration-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:px-8 sm:py-8"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-2xl font-medium leading-tight tracking-tight text-warm-white transition-colors duration-300 group-hover:text-brand">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-warm-white/50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </span>
                <span className="mt-4 text-pretty text-sm leading-relaxed text-warm-white/70">{item.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </InkGrid>
  );
}

/* ------------------------------------------------------------------ why us, with the figures */

// The reasons as Home's reading list, closed by the page's figures in a ruled row, each counting up once.
function Reasons({ block }: { block: Of<'reasons'> }) {
  return (
    <ReadingList eyebrow={block.eyebrow} heading={block.heading} intro={block.intro} items={block.items} label={block.label}>
      <Reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 sm:grid-cols-3">
        {block.stats.map((stat) => (
          <div key={stat.label} className="bg-navy px-6 py-6 sm:px-8">
            <p className="font-display text-3xl font-medium leading-tight tracking-tight tabular-nums text-warm-white md:text-4xl">
              <CountUp value={stat.value} />
            </p>
            <p className={cn(META, 'mt-2 text-warm-white/60')}>{stat.label}</p>
          </div>
        ))}
      </Reveal>
    </ReadingList>
  );
}

/* ------------------------------------------------------------------ the industries strip */

// The industries as Home's band of terms drifting over its ruler, under a small label and a link to every sector.
// The band is hidden from screen readers, so the names are listed for them too.
function Industries({ block }: { block: Of<'industries'> }) {
  return (
    <section aria-label={block.eyebrow} className="bg-warm-white pt-10 text-navy">
      <div className="mx-auto mb-4 flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 md:px-12 lg:px-0">
        <p className="flex items-center gap-2 text-sm font-medium text-navy/55">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          {block.eyebrow}
        </p>
        <Link
          href={block.link.href}
          className="group inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-navy underline decoration-navy/20 underline-offset-4 transition-colors duration-300 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {block.link.label}
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ul className="sr-only">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <VelocityMarquee items={block.items} label="industries" />
    </section>
  );
}

/* ------------------------------------------------------------------ the page */

const DARK: Block['kind'][] = ['pains', 'course', 'plans', 'audiences', 'reasons'];

// Sections a design comparison can swap in; any left out render as normal.
export type AudienceSlots = { pains?: (block: Of<'pains'>) => React.ReactNode };

function Section({ page, block, onPick, slots }: { page: AudiencePageData; block: Block; onPick: (name: string) => void; slots: AudienceSlots }) {
  switch (block.kind) {
    case 'pains':
      return slots.pains ? slots.pains(block) : <PainGrid {...block} />;
    case 'books':
      return <BookTiles page={page} block={block} />;
    case 'capabilities':
      return <CapabilityTiles {...block} />;
    case 'course':
      return <CourseLine {...block} />;
    case 'plans':
      return <PlanStack {...block} onPick={onPick} />;
    case 'audiences':
      return <Audiences block={block} />;
    case 'reasons':
      return <Reasons block={block} />;
    case 'industries':
      return <Industries block={block} />;
  }
}

const sentence = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

export function AudiencePage({ id, slots = {} }: { id: string; slots?: AudienceSlots }) {
  const page = AUDIENCE_PAGES[id];
  const { hero } = page;
  // A plan picked on its card is carried into the enquiry.
  const [interest, setInterest] = useState<string>(page.audience);

  const rail: RailStop[] = [
    { id: 'top', label: page.audience },
    // The industries strip is a band between sections, not a section of its own.
    ...page.blocks
      .filter((block) => block.kind !== 'industries')
      .map((block) => ({ id: block.id, label: block.rail ?? sentence(block.eyebrow), dark: DARK.includes(block.kind) })),
    { id: 'questions', label: 'Common questions' },
    { id: 'get-started', label: 'Get started' },
  ];

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={rail} />
      <div id="top">
        <PageHero
          label={hero.eyebrow}
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          body={hero.body}
          chips={hero.chips}
          primary={{ label: hero.primary, href: '#get-started' }}
          secondary={hero.secondary}
          visual={
            // Room either side for the audience labels, which sit just outside the compass ring
            <div className="flex animate-fade justify-center px-[16%] pt-8 pb-6 [animation-delay:200ms] sm:px-[12%] lg:pt-0">
              <RouteCompass here={page.compass?.here ?? page.audience} points={page.compass?.points ?? AUDIENCES} className="w-full max-w-sm lg:max-w-[min(100%,50svh,26rem)]" />
            </div>
          }
        />
      </div>
      {page.blocks.map((block) => (
        <div key={block.id} id={block.id} className="scroll-mt-16">
          <Section page={page} block={block} onPick={setInterest} slots={slots} />
        </div>
      ))}
      <div id="questions" className="scroll-mt-16">
        <Faq {...page.faq} name={`faq-${page.id}`} />
      </div>
      <ClosingEnquiry {...page.close} interest={interest} />
    </div>
  );
}
