'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { BookStage, Tile, type Scrub } from '@/components/home/HomeBento';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { ClosingEnquiry, InkGrid, LayerStack, META, Operators, PageHero, QuoteGrid, type Person } from '@/components/inner/InnerSections';
import { CountUp } from '@/components/motion/CountUp';
import { HoldBar } from '@/components/motion/HoldBar';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { Reveal } from '@/components/motion/Reveal';
import { useTurning } from '@/components/motion/useTurning';
import { EASE_OUT, SETTLE, STAGGER } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { benchMember } from '@/lib/partners';
import { leadNames, sectors } from '@/lib/sectors';
import { SECTOR_PAGES, type SectorPageData } from './sectorPages';

// One sector page, built from the approved Home sections: the opening, the navy proof grid, the bento of flip books,
// the stack of cards, the photo reel and the closing enquiry. Each sector's words live in sectorPages.ts; the sections
// shared with the capability pages live in components/inner.

// A sector with its full blueprint: every section is present.
type FullSector = SectorPageData & Required<Pick<SectorPageData, 'quotes' | 'walls' | 'engage' | 'stack' | 'verticals' | 'operators'>>;
const isFull = (page: SectorPageData): page is FullSector =>
  !!(page.quotes && page.walls && page.engage && page.stack && page.verticals && page.operators);

// Each wall's flip book, made once per sector at load, so a tile never sees a new component type and remounts.
const BOOKS: Record<string, ((scrub: Scrub) => React.ReactElement)[]> = Object.fromEntries(
  Object.values(SECTOR_PAGES).map((page) => [
    page.id,
    (page.walls?.items ?? []).map((wall) => {
      const Book = (scrub: Scrub) => <BookStage {...scrub} cards={wall.steps} />;
      return Book;
    }),
  ]),
);

/* ------------------------------------------------------------------ opening */

// A figure that starts with a number (or a currency or "~") counts up; a name shows as it is.
const NUMERIC = /^(~|₹|US\$)?\d/;

// How long each proof figure holds over the opening photo, and the first one, which waits for the entrance.
const HERO_HOLD_MS = 3000;
const HERO_FIRST_HOLD_MS = 4200;

// The sector's proof figures, turning over the opening photo like the Home hero's headline, so the first screen
// already carries a number. Every figure shares one cell, so a turn is a crossfade; a number counts up as it arrives.
// The Proof section lists them all, so screen readers skip this copy.
function HeroFigures({ figures, turn, index, holdMs }: { figures: { value: string; label: string }[]; turn: number; index: number; holdMs: number }) {
  return (
    <div aria-hidden="true" className="relative mt-4 border-t border-white/20 pt-4">
      <HoldBar turn={turn} holdMs={holdMs} track="bg-transparent" className="-top-px left-0 right-0" />
      <div className="grid">
        {figures.map((figure, i) => (
          <div
            key={figure.value}
            className={cn('col-start-1 row-start-1 self-end transition-[opacity,visibility,translate] duration-300 ease-out', i === index ? 'opacity-100' : 'invisible translate-y-2 opacity-0')}
          >
            <p className="text-balance font-display text-2xl font-medium leading-tight tracking-tight text-brand tabular-nums md:text-3xl">
              {i === index && NUMERIC.test(figure.value) ? <CountUp key={turn} value={figure.value} duration={1.2} /> : figure.value}
            </p>
            <p className="mt-1 line-clamp-2 text-pretty text-sm leading-snug text-warm-white/80">{figure.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// The sector's own photo from the Home reel, so the card a visitor opened there carries on into its page. Over it, the
// sector's proof figures turn by themselves; pointing at the photo holds the one showing.
function SectorPhoto({ page }: { page: SectorPageData }) {
  const { photo } = page.hero;
  const figures = sectors.find((s) => s.id === page.id)?.figures ?? [];
  const ref = useRef<HTMLDivElement>(null);
  const { index, turn, holdProps, holdMs } = useTurning({ count: figures.length, holdMs: HERO_HOLD_MS, firstHoldMs: HERO_FIRST_HOLD_MS, ref });
  return (
    <div
      ref={ref}
      {...holdProps}
      className="group relative h-[min(62svh,440px)] animate-fade overflow-hidden rounded-2xl [animation-delay:200ms] lg:h-[min(calc(100svh-9rem),600px)]"
    >
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 440px, 100vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        style={{ objectPosition: photo.position }}
      />
      {/* The caption here is tall (label, a two-line name and the turning figures), so the scrim reaches higher and
          holds its depth longer than on a reel card, or the small label sits on bare photo. */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy from-10% via-navy/30 via-60% to-navy/0" />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-warm-white transition-transform duration-300 ease-out group-hover:-translate-y-1 md:p-6">
        <p className={cn(META, 'mb-1 text-warm-white/85')}>{page.sector}</p>
        <p className="font-display text-3xl font-medium">{page.name}</p>
        {figures.length > 0 && <HeroFigures figures={figures} turn={turn} index={index} holdMs={holdMs} />}
      </div>
    </div>
  );
}

function SectorHero({ page }: { page: SectorPageData }) {
  const { hero } = page;
  return (
    <PageHero
      label={`${page.name} sector`}
      eyebrow={hero.eyebrow}
      headline={hero.headline}
      body={hero.body}
      primary={{ label: hero.cta ?? 'Talk to the team', href: '/contact' }}
      secondary={{ label: 'All Sectors', href: '/sectors' }}
      visual={<SectorPhoto page={page} />}
    />
  );
}

/* ------------------------------------------------------------------ what founders say */

// The copy wraps each quote in straight quotes, which the display face draws as two closing marks.

function Quotes({ page }: { page: FullSector }) {
  return <QuoteGrid {...page.quotes} />;
}

/* ------------------------------------------------------------------ the walls, and how we engage */

// How many columns the last engagement cell spans, by how many items the short last row holds.
const LAST_SPAN: Record<number, string> = { 1: 'sm:col-span-3', 2: 'sm:col-span-2' };

// The walls as the Home tiles, each holding a flip book of the four hurdles named in its own text. Closed by how we
// engage, so the section reads as the problem and then the answer.
function Walls({ page }: { page: FullSector }) {
  const reduceMotion = useReducedMotion();
  const { walls, engage } = page;
  const books = BOOKS[page.id];

  return (
    <section aria-label={walls.eyebrow} className="bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={walls.eyebrow} parts={walls.heading} />
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {walls.items.map((wall, i) => (
            <Reveal key={wall.title} delay={i * STAGGER} className="flex">
              <Tile item={{ name: wall.title, tagline: wall.body }} still={!!reduceMotion} column={i} drawing={books[i]} tall autoplay={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 grid gap-6 border-t border-navy/10 pt-10 lg:grid-cols-[0.8fr_2.2fr] lg:items-center lg:gap-10">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">{engage.eyebrow}</p>
            <h3 className="font-display text-2xl font-medium leading-tight tracking-tight">
              {engage.heading.map((part) => (
                <span key={part.text} className={part.className}>
                  {part.text}
                </span>
              ))}
            </h3>
          </div>
          {/* Ruled cells, three to a row; a short last row stretches its final cell, so no empty cell shows */}
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-navy/[0.08] bg-navy/10 sm:grid-cols-3">
            {engage.items.map((item, i) => (
              <li
                key={item}
                className={cn(
                  'flex items-start gap-3 bg-white px-5 py-4 text-sm font-medium leading-snug text-navy',
                  i === engage.items.length - 1 && LAST_SPAN[engage.items.length % 3],
                )}
              >
                <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the sub-verticals */

type Vertical = FullSector['verticals']['items'][number];

// One sub-vertical as a tall full-bleed photo card. Until its photo is picked, the card shows an empty frame.
function VerticalCard({ item }: { item: Vertical }) {
  return (
    <article className="group relative aspect-[3/4] w-[68vw] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[42vw] md:aspect-auto md:h-[min(52svh,480px)] md:w-[min(26vw,340px)]">
      {item.photo ? (
        <Image
          src={item.photo.src}
          alt=""
          fill
          sizes="(min-width: 768px) 340px, 70vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          style={{ objectPosition: item.photo.position }}
        />
      ) : (
        <div className="absolute inset-0 border border-white/10 bg-white/5" style={{ backgroundImage: 'radial-gradient(rgb(247 247 245 / 0.14) 1px, transparent 1.3px)', backgroundSize: '14px 14px' }}>
          <p className={cn(META, 'absolute left-5 top-5 text-warm-white/40')}>Photo to come</p>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1 md:p-6">
        <h3 className="font-display text-2xl font-medium text-warm-white md:text-3xl">{item.name}</h3>
        <p className="mt-2 line-clamp-4 text-pretty text-sm font-light leading-snug text-warm-white/80">{item.desc}</p>
      </div>
    </article>
  );
}

// The sub-verticals as the Home sector reel: on desktop the section pins and scrolling glides the reel sideways; on
// phones and for reduced motion it is an ordinary sideways swipe.
function Verticals({ page }: { page: FullSector }) {
  const { verticals } = page;
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || reduceMotion) return;
    const wide = window.matchMedia('(min-width: 768px)');
    const measure = () => setDistance(wide.matches ? Math.max(0, track.offsetWidth - document.documentElement.clientWidth) : 0);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    wide.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      wide.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
    };
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });
  const x = useTransform(progress, (p) => -p * distance);

  return (
    <section
      ref={sectionRef}
      aria-label={verticals.eyebrow}
      style={{ ['--reel' as string]: `${distance}px` }}
      className="relative bg-navy text-warm-white md:h-[calc(100svh-4rem+var(--reel))]"
    >
      <div className="relative overflow-hidden py-16 md:sticky md:top-16 md:flex md:h-[calc(100svh-4rem)] md:flex-col md:justify-center md:py-0">
        <NavyBackdrop />
        <div className="relative px-6 md:px-12">
          <SectionHeader eyebrow={verticals.eyebrow} parts={verticals.heading} className="mx-auto mb-8 w-full max-w-6xl md:mb-[clamp(16px,3.5svh,36px)]">
            {distance > 0 && <p className={cn(META, 'text-warm-white/40')}>Scroll to move along →</p>}
          </SectionHeader>
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex w-full snap-x snap-mandatory scroll-px-6 items-center gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:gap-5 md:pb-0 md:motion-safe:w-max md:motion-safe:snap-none md:motion-safe:overflow-visible md:pl-[max(3rem,calc((100vw-72rem)/2))] md:pr-12"
        >
          {verticals.items.map((item) => (
            <VerticalCard key={item.name} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what we fix, and who leads it */

// The sector's leads from the content refresh (lib/sectors.ts), as operator cards with their portraits.
function leadPeople(id: string): Person[] {
  const sector = sectors.find((s) => s.id === id);
  return (sector?.leads ?? []).flatMap((lead) => {
    const member = benchMember(lead.name);
    if (!member) return [];
    return [{ name: member.name, role: member.focus, bg: member.eir ? 'Entrepreneur in residence' : 'Partner', depth: lead.note ?? '', slug: member.slug, image: member.image }];
  });
}

// What we fix, on navy: the fixes as a numbered list beside the sector's photo, with the fix being read written large
// over the photo. Like the Home hero it turns through them by itself, a fill under the item showing how long each
// holds, and the photo drifts to a new framing on each turn; pointing pauses it, and pointing at a fix shows it.
const FIX_HOLD_MS = 3500;
// A slightly different framing of the photo for each fix, so every turn moves the picture as well as the words.
const FRAMES = [
  { scale: 1.04, x: '0%', y: '0%' },
  { scale: 1.1, x: '-3%', y: '-2%' },
  { scale: 1.08, x: '3%', y: '-1%' },
  { scale: 1.12, x: '-2%', y: '2%' },
  { scale: 1.06, x: '2%', y: '1%' },
];

function Fixes({ id, name, photo }: { id: string; name: string; photo: { src: string; position?: string } }) {
  const sector = sectors.find((s) => s.id === id)!;
  const fixes = sector.capabilities;
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { index: active, turn, pick, holdProps, turning, holdMs } = useTurning({ count: fixes.length, holdMs: FIX_HOLD_MS, ref });
  const frame = FRAMES[active % FRAMES.length];

  return (
    <InkGrid eyebrow={sector.sector} heading={[{ text: 'What we fix ' }, { text: `in ${name}.`, className: 'text-brand' }]}>
      <Reveal>
        <div ref={ref} {...holdProps} className="grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-5">
          {/* The fixes */}
          <ol className="order-2 border-t border-white/15 lg:order-1">
            {fixes.map((fix, i) => (
              <li key={fix} className="border-b border-white/15">
                <button
                  type="button"
                  aria-pressed={active === i}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && pick(i)}
                  onFocus={() => pick(i)}
                  onClick={() => pick(i)}
                  className="press group relative flex w-full items-start gap-4 py-4 pl-4 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {active === i && <motion.span aria-hidden="true" layoutId={`fix-marker-${id}`} transition={SETTLE} className="absolute inset-y-0 left-0 z-10 w-0.5 bg-brand" />}
                  {active === i && turning && <HoldBar turn={turn} holdMs={holdMs} track="bg-white/10" className="-bottom-px left-4 right-0" />}
                  <span className={cn(META, 'mt-1 shrink-0 tabular-nums', active === i ? 'text-brand' : 'text-warm-white/40')}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={cn('text-pretty font-display text-[17px] font-medium leading-snug tracking-tight transition-colors duration-300', active === i ? 'text-warm-white' : 'text-warm-white/55 group-hover:text-warm-white/85')}>
                    {fix}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* The photo, with the fix being read over it. Every fix shares one cell, so a turn is a crossfade. */}
          <div aria-hidden="true" className="relative order-1 h-64 overflow-hidden rounded-3xl sm:h-80 lg:order-2 lg:h-auto lg:min-h-[26rem]">
            <motion.div
              className="absolute inset-0"
              animate={reduceMotion ? undefined : { scale: frame.scale, x: frame.x, y: frame.y }}
              transition={{ duration: 3.5, ease: EASE_OUT }}
            >
              <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
            <div className="absolute inset-x-0 bottom-0 grid p-6 sm:p-8">
              {fixes.map((fix, i) => (
                <div key={fix} className={cn('col-start-1 row-start-1 self-end transition-[opacity,visibility,translate] duration-300 ease-out', active === i ? 'opacity-100' : 'invisible translate-y-2 opacity-0')}>
                  <p className={cn(META, 'mb-3 tabular-nums text-warm-white/70')}>
                    {String(i + 1).padStart(2, '0')} / {String(fixes.length).padStart(2, '0')}
                  </p>
                  <p className="text-balance font-display text-2xl font-medium leading-tight tracking-tight text-warm-white md:text-3xl">{fix}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </InkGrid>
  );
}

// How long each figure holds in the Proof grid.
const PROOF_HOLD_MS = 3000;

// The proof, on paper: the figures and names from the draft's proof as large cells, the leads' faces under them, and
// the full proof paragraph one click away. Like the Home hero, the grid turns through the figures by itself: an orange
// marker slides to the figure being read, a fill under it shows how long it holds, and a number counts up again each
// time it is reached. Pointing at the grid pauses it, and pointing at a figure picks it.
function Proof({ id, name }: { id: string; name: string }) {
  const sector = sectors.find((s) => s.id === id)!;
  const [open, setOpen] = useState(false);
  const figures = sector.figures ?? [];
  const ref = useRef<HTMLDivElement>(null);
  const { index: active, turn, pick, holdProps, turning, holdMs } = useTurning({ count: figures.length, holdMs: PROOF_HOLD_MS, ref });
  // With reduced motion nothing turns, so every figure shows at full strength.
  const still = useReducedMotion();
  if (!figures.length) return null;
  const columns = figures.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : figures.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <section aria-label="Proof" className="bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow="Proof" parts={[{ text: 'They have run the plays ' }, { text: `in ${name}.`, className: 'text-brand' }]} />
        <Reveal>
          <div ref={ref} {...holdProps} className={cn('grid gap-px overflow-hidden rounded-2xl border border-navy/[0.08] bg-navy/[0.08]', columns)}>
            {figures.map((figure, i) => {
              const numeric = NUMERIC.test(figure.value);
              const on = active === i;
              const lit = on || !!still;
              return (
                <Reveal key={figure.value} delay={i * STAGGER} y={8} className="flex bg-white">
                  <button
                    type="button"
                    aria-pressed={on}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && pick(i)}
                    onFocus={() => pick(i)}
                    onClick={() => pick(i)}
                    className="press group relative w-full px-5 py-6 text-left transition duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:px-6 sm:py-8"
                  >
                    {on && <motion.span aria-hidden="true" layoutId={`proof-marker-${id}`} transition={SETTLE} className="absolute inset-x-0 top-0 z-10 h-0.5 bg-brand" />}
                    {on && turning && <HoldBar turn={turn} holdMs={holdMs} track="bg-navy/[0.06]" className="inset-x-0 bottom-0" />}
                    <span
                      className={cn(
                        'block font-display font-medium leading-none tracking-tight tabular-nums transition-colors duration-300',
                        numeric ? 'whitespace-nowrap text-[clamp(28px,6vw,44px)] lg:text-[clamp(28px,3vw,44px)]' : 'text-balance text-2xl leading-tight md:text-3xl',
                        lit ? (numeric ? 'text-brand' : 'text-navy') : numeric ? 'text-brand/45 group-hover:text-brand/70' : 'text-navy/40 group-hover:text-navy/70',
                      )}
                    >
                      {/* A number counts up each time the grid reaches it; between times it rests at its value */}
                      {numeric && on ? <CountUp key={turn} value={figure.value} duration={1.2} /> : figure.value}
                    </span>
                    <span className={cn('mt-3 block text-pretty text-sm leading-snug transition-colors duration-300', lit ? 'text-grey' : 'text-grey/55')}>{figure.label}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-navy/[0.08] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-3 text-sm text-grey">
                <span className="flex -space-x-2">
                  {sector.leads.map((lead) => {
                    const member = benchMember(lead.name);
                    return member ? (
                      <span key={lead.name} className="relative size-8 overflow-hidden rounded-full bg-[#EFF1F3] ring-2 ring-white">
                        <Image src={member.image} alt="" fill sizes="32px" className="object-cover object-top" />
                      </span>
                    ) : null;
                  })}
                </span>
                <span>
                  Led by <span className="font-medium text-navy">{leadNames(sector)}</span>
                </span>
              </p>
              {sector.proof && (
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                  className="press inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-navy underline decoration-navy/20 underline-offset-4 transition duration-300 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {open ? 'Hide the full proof' : 'Read the full proof'}
                  <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
                </button>
              )}
            </div>
            {sector.proof && (
              <div className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                <p className="overflow-hidden text-pretty text-base font-light leading-relaxed text-grey">
                  <span className="block pt-4">{sector.proof}</span>
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the page */

// `second` replaces the section after the opening (the founder quotes, or what we fix); the lab uses it to compare designs.
export function SectorPage({ id, second }: { id: string; second?: ReactNode }) {
  const page = SECTOR_PAGES[id];
  const close = <ClosingEnquiry {...page.close} interest={page.name} />;

  const leads = leadPeople(page.id);

  // The standard sector page, for every sector without its own full blueprint: the opening, what we fix, the proof,
  // the team and the enquiry that closes it.
  if (!isFull(page)) {
    const hasProof = !!sectors.find((sector) => sector.id === page.id)?.figures?.length;
    const rail: RailStop[] = [
      { id: 'top', label: page.name },
      { id: 'what-we-fix', label: 'What we fix', dark: true },
      ...(hasProof ? [{ id: 'proof', label: 'Proof' }] : []),
      { id: 'team', label: 'The team' },
      { id: 'get-started', label: 'Work with us' },
    ];
    return (
      <div className="pt-16 font-sans">
        <SectionRail stops={rail} />
        <div id="top">
          <SectorHero page={page} />
        </div>
        <div id="what-we-fix" className="scroll-mt-16">
          {second ?? <Fixes id={page.id} name={page.name} photo={page.hero.photo} />}
        </div>
        {hasProof && (
          <div id="proof" className="scroll-mt-16">
            <Proof id={page.id} name={page.name} />
          </div>
        )}
        <div id="team" className="scroll-mt-16 border-t border-navy/10">
          <Operators
            eyebrow="The Team Behind This"
            heading={[{ text: `Operators who have been inside ${page.name}, ` }, { text: 'not just advised it.', className: 'text-brand' }]}
            people={leads}
            spotlight
          />
        </div>
        {close}
      </div>
    );
  }

  const rail: RailStop[] = [
    { id: 'top', label: page.name },
    { id: 'founder-quotes', label: 'Founder quotes', dark: true },
    { id: 'walls', label: 'Where founders get stuck' },
    { id: 'capability-stack', label: page.stack.eyebrow.charAt(0) + page.stack.eyebrow.slice(1).toLowerCase() },
    { id: 'sub-verticals', label: 'Sub-verticals', dark: true },
    { id: 'team', label: 'The team' },
    { id: 'get-started', label: 'Work with us' },
  ];

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={rail} />
      <div id="top">
        <SectorHero page={page} />
      </div>
      <div id="founder-quotes" className="scroll-mt-16">
        {second ?? <Quotes page={page} />}
      </div>
      <div id="walls" className="scroll-mt-16">
        <Walls page={page} />
      </div>
      <div id="capability-stack" className="scroll-mt-16">
        <LayerStack {...page.stack} />
      </div>
      <div id="sub-verticals" className="scroll-mt-16">
        <Verticals page={page} />
      </div>
      <div id="team" className="scroll-mt-16">
        <Operators {...page.operators} people={leads.length ? leads : page.operators.people} spotlight />
      </div>
      {close}
    </div>
  );
}
