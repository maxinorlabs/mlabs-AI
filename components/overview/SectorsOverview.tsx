'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { SectorStories } from '@/components/home/SectorStories';
import { ClosingEnquiry, PageHero } from '@/components/inner/InnerSections';
import { SECTOR_PHOTOS, sectors } from '@/lib/sectors';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The Sectors page, built from the approved Home sections: the opening with an index of the six sectors, the reel of
// sector stories, and the closing enquiry. The words are the page's own.

const RAIL: RailStop[] = [
  { id: 'top', label: 'Sectors' },
  { id: 'the-sectors', label: 'The sectors', dark: true },
  { id: 'get-started', label: "Let's talk" },
];

// The six sectors as an index on the tile's white card. The well shows the photo of the sector pointed at or
// focused, crossfading from the last one, and the orange marker slides to its row. Each row opens that sector's page.
function SectorIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex min-w-0 animate-fade flex-col rounded-2xl border border-navy/[0.08] bg-white p-1.5 [animation-delay:200ms]">
      <div aria-hidden="true" className="relative h-44 shrink-0 overflow-hidden rounded-xl bg-[#EFF1F3] sm:h-56 lg:h-[clamp(8rem,calc(100svh-27.5rem),16rem)]">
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
      </div>
      <ol className="px-1.5 pt-1.5">
        {sectors.map((sector, i) => (
          <li key={sector.id} className="border-b border-navy/[0.06] last:border-b-0">
            <Link
              href={sector.standaloneUrl}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="press group relative flex items-center gap-4 py-2.5 pl-3.5 pr-2 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {active === i && <motion.span aria-hidden="true" layoutId="sector-index-marker" transition={SETTLE} className="absolute inset-y-1.5 left-0 z-10 w-0.5 bg-brand" />}
              {/* The sector's line reads in full: under its name on phones, wrapping beside it on wider screens */}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
                <span
                  className={cn(
                    'shrink-0 font-display text-[17px] font-medium leading-tight tracking-tight transition-colors duration-300 sm:w-24',
                    active === i ? 'text-brand' : 'text-navy',
                  )}
                >
                  {sector.name}
                </span>
                <span className="min-w-0 text-pretty text-sm leading-snug text-grey/80">{sector.sector}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className={cn(
                  'size-4 shrink-0 transition-[color,translate] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                  active === i ? 'text-brand' : 'text-navy/30',
                )}
              />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SectorsOverview() {
  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={RAIL} />
      <div id="top">
        <PageHero
          label="Sectors"
          eyebrow="Where Operators Meet Sector Depth"
          headline={[{ text: "We don't just know your industry. " }, { text: "We've built inside it.", className: 'text-brand' }]}
          body="Maxinor's operator network brings hands-on sector experience in six high-growth sectors, from ideation through execution."
          primary={{ label: 'Find Your Sector', href: '#the-sectors' }}
          visual={<SectorIndex />}
        />
      </div>

      <div id="the-sectors" className="scroll-mt-16">
        <SectorStories
          eyebrow="The Sectors"
          heading={[{ text: "They've run " }, { text: 'the plays.', className: 'text-brand' }]}
          intro="This is why Maxinor operators are not advisors who have read the playbook."
        />
      </div>

      <ClosingEnquiry
        eyebrow="Let's Talk"
        heading={[{ text: 'Not sure which sector ' }, { text: 'fits your problem?', className: 'text-brand' }]}
        body="Tell us what you're building. We'll tell you where we fit, and if we don't, we'll say so."
        bordered={false}
      />
    </div>
  );
}
