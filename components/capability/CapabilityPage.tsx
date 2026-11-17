'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { STEPS } from '@/components/home/capabilitySteps';
import { BookStage, ITEMS, Tile, type Scrub } from '@/components/home/HomeBento';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { ClosingEnquiry, Faq, LayerStack, Operators, PageHero, PainGrid, ReadingList } from '@/components/inner/InnerSections';
import { CAPABILITY_PAGES, type CapabilityPageData } from './capabilityPages';

// One capability page, built from the approved Home sections: the opening with the capability's own flip book, the
// navy grid of pain points, the stack of cards, the reading list, the operators, the questions and the closing
// enquiry. Each capability's words live in capabilityPages.ts; the sections live in components/inner.

// Each capability's flip book, made once at load, so its tile never sees a new component type and remounts.
const BOOKS: Record<string, (scrub: Scrub) => React.ReactElement> = Object.fromEntries(
  [...Object.entries(STEPS), ...Object.values(CAPABILITY_PAGES).flatMap((page) => (page.steps ? [[page.path, page.steps] as const] : []))].map(([path, cards]) => {
    const Book = (scrub: Scrub) => <BookStage {...scrub} cards={cards} />;
    return [path, Book];
  }),
);

/* ------------------------------------------------------------------ opening */

// The capability's Home tile, shown large: the flip book a visitor pointed at on Home opens again here, and the pointer
// turns its pages.
function TileVisual({ page }: { page: CapabilityPageData }) {
  const reduceMotion = useReducedMotion();
  const home = ITEMS.find((item) => item.href === page.path);
  return (
    <div className="flex animate-fade [animation-delay:200ms]">
      <Tile
        item={{ name: home?.name ?? page.name, tagline: home?.tagline ?? page.tagline ?? '' }}
        still={!!reduceMotion}
        column={0}
        drawing={BOOKS[page.path]}
        panelClass="h-72 shrink-0 sm:h-80 lg:h-[min(calc(100svh-17rem),26rem)]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ the page */

// Sections a design comparison can swap in; any left out render as normal.
export type CapabilitySlots = { pains?: ReactNode; stack?: ReactNode; afterStack?: ReactNode; engage?: ReactNode };

export function CapabilityPage({ id, slots = {} }: { id: string; slots?: CapabilitySlots }) {
  const page = CAPABILITY_PAGES[id];
  const { hero } = page;
  // Every capability has its operator section on paper, so the FAQ after it sits on navy.
  const faqDark = true;

  const rail: RailStop[] = [
    { id: 'top', label: page.name },
    { id: 'pain-points', label: 'Pain points', dark: true },
    { id: 'capability-stack', label: 'Capability stack' },
    { id: 'how-we-engage', label: 'How we engage', dark: true },
    { id: 'team', label: 'The team' },
    { id: 'questions', label: 'Common questions', dark: faqDark },
    { id: 'get-started', label: 'Work with us' },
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
          primary={{ label: 'Talk to the team', href: '/contact' }}
          secondary={{ label: 'All Capabilities', href: '/capabilities' }}
          visual={<TileVisual page={page} />}
        />
      </div>
      <div id="pain-points" className="scroll-mt-16">
        {slots.pains ?? <PainGrid {...page.pains} />}
      </div>
      <div id="capability-stack" className="scroll-mt-16">
        {slots.stack ?? <LayerStack {...page.stack} bordered={false} />}
      </div>
      {slots.afterStack}
      <div id="how-we-engage" className="scroll-mt-16">
        {slots.engage ?? <ReadingList {...page.engage} label={page.name} />}
      </div>
      <div id="team" className="scroll-mt-16">
        <Operators {...page.operators} />
      </div>
      <div id="questions" className="scroll-mt-16">
        <Faq {...page.faq} name={`faq-${page.path}`} dark={faqDark} />
      </div>
      <ClosingEnquiry {...page.close} interest={page.name} bordered={!faqDark} />
    </div>
  );
}
