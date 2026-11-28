'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { SectorStories } from '@/components/home/SectorStories';
import { HoldBar } from '@/components/motion/HoldBar';
import { useTurning } from '@/components/motion/useTurning';
import { ClosingEnquiry, PageHero } from '@/components/inner/InnerSections';
import { SECTOR_PHOTOS, sectors } from '@/lib/sectors';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The Sectors page, built from the approved Home sections: the opening with an index of the fifteen sectors, the reel of
// sector stories, and the closing enquiry. The words are the page's own.

const RAIL: RailStop[] = [
  { id: 'top', label: 'Sectors' },
  { id: 'the-sectors', label: 'The sectors', dark: true },
  { id: 'get-started', label: "Let's talk" },
];

// The fifteen sectors as an index on the tile's white card. The well shows the photo of the sector pointed at or
// focused, crossfading from the last one, with its full name on the photo, and the orange marker slides to its row.
// Live sectors open their page; the new verticals open their story in the reel below. Like the Home hero, it turns
// through the sectors by itself, a fill along the row showing how long each holds; the pointer over the card pauses it.
const INDEX_HOLD_MS = 2000;

function SectorIndex({ onOpen }: { onOpen: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { index: active, turn, pick: setActive, holdProps, turning, holdMs } = useTurning({
    count: sectors.length,
    holdMs: INDEX_HOLD_MS,
    ref,
    firstHoldMs: INDEX_HOLD_MS * 2,
  });
  return (
    <div ref={ref} {...holdProps} className="flex min-w-0 animate-fade flex-col rounded-2xl border border-navy/[0.08] bg-white p-1.5 [animation-delay:200ms]">
      <div aria-hidden="true" className="relative h-36 shrink-0 overflow-hidden rounded-xl bg-[#EFF1F3] sm:h-44 lg:h-[clamp(6rem,calc(100svh-31rem),12rem)]">
        {sectors.map((sector, i) => {
          const photo = SECTOR_PHOTOS[sector.id];
          return (
            <Image
              key={sector.id}
              src={photo.src}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 460px, 100vw"
              className={cn('object-cover transition-[opacity,scale] duration-500 ease-out', active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0')}
              style={{ objectPosition: photo.position }}
            />
          );
        })}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
        <div className="absolute inset-x-0 bottom-0 grid p-3.5">
          {sectors.map((sector, i) => (
            <p
              key={sector.id}
              className={cn(
                'col-start-1 row-start-1 truncate text-sm font-medium text-warm-white transition-[opacity,visibility] duration-300 ease-out',
                active === i ? 'opacity-100' : 'invisible opacity-0',
              )}
            >
              {sector.sector}
            </p>
          ))}
        </div>
      </div>
      <ol className="grid px-1.5 pt-1.5 sm:grid-cols-2 sm:gap-x-4">
        {sectors.map((sector, i) => {
          const row = (
            <>
              {active === i && <motion.span aria-hidden="true" layoutId="sector-index-marker" transition={SETTLE} className="absolute inset-y-1.5 left-0 z-10 w-0.5 bg-brand" />}
              {active === i && turning && <HoldBar turn={turn} holdMs={holdMs} className="-bottom-px left-3 right-0" />}
              <span
                className={cn(
                  'min-w-0 flex-1 text-pretty text-sm font-medium leading-snug transition-colors duration-300',
                  active === i ? 'text-brand' : 'text-navy',
                )}
              >
                {sector.name}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className={cn(
                  'size-3.5 shrink-0 transition-[color,translate] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                  active === i ? 'text-brand' : 'text-navy/30',
                )}
              />
            </>
          );
          const shared = {
            onMouseEnter: () => setActive(i),
            onFocus: () => setActive(i),
            className:
              'press group relative flex w-full items-center gap-3 py-2 pl-3 pr-1.5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          };
          return (
            <li key={sector.id} className="border-b border-navy/[0.06]">
              {sector.standaloneUrl ? (
                <Link href={sector.standaloneUrl} {...shared}>
                  {row}
                </Link>
              ) : (
                <button type="button" onClick={() => onOpen(sector.id)} aria-label={`Open the ${sector.name} story`} {...shared}>
                  {row}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function SectorsOverview() {
  // A new vertical picked in the index opens its story in the reel.
  const [story, setStory] = useState<string | null>(null);
  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={RAIL} />
      <div id="top">
        <PageHero
          label="Sectors"
          eyebrow="Where operators meet sector depth"
          headline={[{ text: "We don't just know your industry. " }, { text: "We've built inside it.", className: 'text-brand' }]}
          body="Fifteen sectors, each led by a partner who has owned a P&L, shipped a product or closed the deals in that industry."
          primary={{ label: 'Find your sector', href: '#the-sectors' }}
          visual={<SectorIndex onOpen={setStory} />}
        />
      </div>

      <div id="the-sectors" className="scroll-mt-16">
        <SectorStories
          eyebrow="The Sectors"
          heading={[{ text: "They've run " }, { text: 'the plays.', className: 'text-brand' }]}
          intro="This is why Maxinor operators are not advisors who have read the playbook."
          open={story}
          onOpenChange={setStory}
        />
      </div>

      <ClosingEnquiry
        eyebrow="Let's Talk"
        heading={[{ text: 'Not sure which sector ' }, { text: 'fits your problem?', className: 'text-brand' }]}
        body="Tell us what is blocking growth. We will match you with the partner who has solved it before."
        bordered={false}
      />
    </div>
  );
}
