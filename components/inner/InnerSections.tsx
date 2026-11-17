'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { CompassRing } from '@/components/Compass';
import { ContactForm } from '@/components/contact/ContactForm';
import { SectionHeader } from '@/components/home/SectionHeader';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { Reveal } from '@/components/motion/Reveal';
import type { TextPart } from '@/components/motion/RevealText';
import { useScrub } from '@/components/motion/useScrub';
import { SETTLE } from '@/lib/motion';
import { configuredBasePath, withBasePath } from '@/lib/site-path';
import { scrollToElement } from '@/lib/smooth-scroll';
import { PARTNER_FACES } from '@/lib/partners';
import { getTeamLinkedIn } from '@/lib/team-links';
import { cn } from '@/lib/utils';

// The sections the inner pages (sectors, capabilities) share, each one an approved Home pattern taking that page's
// own words. Page-specific sections live with their page.

export const PRIMARY =
  'press group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
export const SECONDARY =
  'press inline-flex items-center rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition duration-300 hover:border-navy/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
export const META = 'text-[11px] font-medium uppercase tracking-[0.22em]';
const DOTS = { backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.16) 1px, transparent 1.4px)' };

export type Heading = { eyebrow: string; heading: TextPart[] };
export type Layer = { tier: string; description: string; groups: { label: string; items: string[] }[] };
export type Person = { name: string; role: string; bg: string; depth: string; slug: string; image: string };

/* ------------------------------------------------------------------ opening */

// The headline's words settle up into place one after another, as on Home. Pure CSS and never hidden, so it paints
// on the first frame.
function Headline({ parts }: { parts: TextPart[] }) {
  let index = 0;
  return (
    <h1 className="text-balance font-display text-[clamp(34px,min(5vw,8svh),64px)] font-medium leading-[1.02] tracking-tight">
      {parts.map((part, p) => (
        <span key={p} className={part.className}>
          {part.text.split(/(\s+)/).map((word, w) =>
            word.trim() === '' ? (
              word
            ) : (
              <span key={w} className="inline-block animate-settle" style={{ animationDelay: `${120 + index++ * 45}ms` }}>
                {word}
              </span>
            ),
          )}
        </span>
      ))}
    </h1>
  );
}

// The opening on the hero's paper: the words on the left and the page's own visual on the right, carried over from the
// Home card a visitor followed here.
export function PageHero({
  label,
  eyebrow,
  headline,
  body,
  chips,
  primary,
  secondary,
  visual,
}: {
  label: string;
  eyebrow: string;
  headline: TextPart[];
  body: string;
  /** Short promises shown as small pills under the body. */
  chips?: string[];
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  visual: ReactNode;
}) {
  return (
    <section aria-label={label} className="relative overflow-hidden bg-warm-white text-navy">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 animate-fade" style={DOTS} />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-12 md:px-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-10">
        <div>
          <p className="mb-4 animate-rise text-[11px] font-bold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
          <Headline parts={headline} />
          <p className="mt-5 max-w-xl animate-rise text-pretty text-base font-light leading-relaxed text-grey [animation-delay:420ms]">{body}</p>
          {chips && (
            <ul className="mt-6 flex animate-rise flex-wrap gap-2 [animation-delay:470ms]">
              {chips.map((chip) => (
                <li key={chip} className={cn(META, 'rounded-full border border-navy/10 bg-white/60 px-3 py-1.5 text-navy/70')}>
                  {chip}
                </li>
              ))}
            </ul>
          )}
          {/* On phones the two buttons rarely fit side by side, so each takes the full width rather than stacking ragged */}
          <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:520ms] max-sm:flex-col">
            <Link href={primary.href} className={cn(PRIMARY, 'justify-center')}>
              {primary.label}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {secondary && (
              <Link href={secondary.href} className={cn(SECONDARY, 'justify-center')}>
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
        {visual}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the ruled navy grid */

// Track record's ruled navy grid, which spreads in from the top right, where the hero's visual sits, like ink.
export function InkGrid({ eyebrow, heading, children }: Heading & { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const progress = useScrub(ref, ['start end', 'start 15%']);
  const clipPath = useTransform(progress, (p) => (reduceMotion ? 'none' : `circle(${(p * 150).toFixed(2)}% at 76% 0%)`));

  return (
    <motion.section ref={ref} style={{ clipPath }} aria-label={eyebrow} className="relative overflow-hidden bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
      <NavyBackdrop />
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading} />
        {children}
      </div>
    </motion.section>
  );
}

// Straight quotes in the copy become curly ones on the page.
const curly = (quote: string) => quote.replace(/^"/, '“').replace(/"$/, '”');

// What founders say, as ruled cells on the navy grid, two to a row. `children` closes the section below the grid.
export function QuoteGrid({ eyebrow, heading, items, children }: Heading & { items: string[]; children?: ReactNode }) {
  return (
    <InkGrid eyebrow={eyebrow} heading={heading}>
      <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 md:grid-cols-2">
        {items.map((quote) => (
          <blockquote key={quote} className="bg-navy px-6 py-7 sm:px-8 sm:py-8">
            <p className="text-pretty font-display text-2xl font-medium leading-tight tracking-tight text-warm-white">{curly(quote)}</p>
          </blockquote>
        ))}
      </Reveal>
      {children}
    </InkGrid>
  );
}

// Where founders get stuck, as ruled cells on the navy grid, three to a row.
export function PainGrid({ eyebrow, heading, items }: Heading & { items: { title: string; body: string }[] }) {
  return (
    <InkGrid eyebrow={eyebrow} heading={heading}>
      <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 md:grid-cols-3">
        {items.map((pain) => (
          <div key={pain.title} className="bg-navy px-6 py-7 sm:px-8 sm:py-8">
            <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-warm-white">{pain.title}</h3>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-warm-white/70">{pain.body}</p>
          </div>
        ))}
      </Reveal>
    </InkGrid>
  );
}

/* ------------------------------------------------------------------ questions */

// A ruled list of questions on native disclosure elements, one open at a time (they share `name`). The open one
// carries the orange rule and its plus turns to a cross. `dark` sets it on navy.
export function Faq({ eyebrow, heading, items, name, dark = false }: Heading & { items: { q: string; a: string }[]; name: string; dark?: boolean }) {
  return (
    <section
      aria-label={eyebrow}
      className={cn('relative overflow-clip px-6 py-16 md:px-12 md:py-20', dark ? 'bg-navy text-warm-white' : 'border-t border-navy/10 bg-warm-white text-navy')}
    >
      {dark && <NavyBackdrop />}
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeader eyebrow={eyebrow} parts={heading} className="mb-0 self-start lg:sticky lg:top-24" />
        <Reveal className={cn('border-t', dark ? 'border-white/15' : 'border-navy/10')}>
          {items.map((item, i) => (
            <details key={item.q} name={name} open={i === 0} className={cn('group relative border-b', dark ? 'border-white/15' : 'border-navy/10')}>
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-brand opacity-0 transition-opacity duration-300 group-open:opacity-100" />
              <summary
                className={cn(
                  'press flex cursor-pointer list-none items-start justify-between gap-6 py-5 pl-4 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden',
                  'hover:text-brand group-open:text-brand',
                )}
              >
                <span className="font-display text-lg font-medium leading-snug md:text-xl">{item.q}</span>
                <Plus aria-hidden="true" className="mt-1 size-4 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className={cn('pb-6 pl-4 pr-10 text-pretty text-base font-light leading-relaxed', dark ? 'text-warm-white/70' : 'text-grey')}>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the reading list */

// Home's reading list: the items on the left, and the one pointed at or focused in the reading panel on the right,
// marked in orange. On phones the list carries each description itself. `label` names the page in the panel,
// `photos` (optional, one per item) opens the panel on that item's photo, and `children` closes the section below.
export function ReadingList({
  eyebrow,
  heading,
  intro,
  items,
  label,
  photos,
  children,
}: Heading & {
  intro?: string;
  items: { title: string; body: string }[];
  label: string;
  photos?: { src: string; position?: string }[];
  children?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  return (
    <section aria-label={eyebrow} className="relative overflow-clip bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
      <NavyBackdrop />
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading}>
          {intro && <p className="text-pretty text-sm font-light leading-relaxed text-warm-white/60">{intro}</p>}
        </SectionHeader>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <ol className="border-t border-white/15">
            {items.map((item, i) => (
              <li key={item.title} className="border-b border-white/15">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="press group relative flex w-full items-start gap-4 py-5 pl-4 text-left transition-[scale] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {active === i && <motion.span aria-hidden="true" layoutId={`reading-marker-${eyebrow}`} transition={SETTLE} className="absolute inset-y-0 left-0 z-10 w-0.5 bg-brand" />}
                  <span className="min-w-0 flex-1">
                    <span className={cn(META, 'mb-1.5 block tabular-nums text-warm-white/60')}>{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={cn(
                        'block font-display text-lg font-medium leading-snug transition-colors duration-300 md:text-xl',
                        active === i ? 'text-brand' : 'text-warm-white group-hover:text-brand',
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="mt-2 block text-pretty text-sm leading-relaxed text-warm-white/70 lg:hidden">{item.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* Every item sits in the same grid cell, so moving down the list is a crossfade with no jump */}
          <div className="relative hidden self-start overflow-hidden rounded-2xl bg-warm-white p-8 text-navy lg:sticky lg:top-24 lg:grid">
            {items.map((item, i) => (
              <div
                key={item.title}
                aria-hidden={active !== i}
                className={cn(
                  'col-start-1 row-start-1 flex flex-col transition-[opacity,visibility,translate] duration-300 ease-out',
                  active === i ? 'opacity-100' : 'invisible translate-y-2 opacity-0',
                )}
              >
                {photos?.[i] && (
                  <div className="group/photo relative mb-6 h-36 overflow-hidden rounded-xl lg:h-[clamp(7rem,calc(100svh-32rem),13rem)]">
                    <Image
                      src={photos[i].src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 520px, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105"
                      style={{ objectPosition: photos[i].position }}
                    />
                  </div>
                )}
                <p className={cn(META, 'mb-4 border-l-2 border-brand pl-3 tabular-nums text-navy/70')}>
                  {String(i + 1).padStart(2, '0')} · {label}
                </p>
                <p className="mb-4 text-balance font-display text-2xl font-medium leading-tight tracking-tight">{item.title}</p>
                <p className="mb-8 flex-1 text-pretty text-base font-light leading-relaxed text-grey">{item.body}</p>
                <div className="border-t border-navy/10 pt-5">
                  <a
                    href="#get-started"
                    tabIndex={active === i ? 0 : -1}
                    onClick={(event) => {
                      const target = document.getElementById('get-started');
                      if (!target) return;
                      event.preventDefault();
                      scrollToElement(target);
                    }}
                    className={PRIMARY}
                  >
                    Start the conversation
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the layer stack */

// Where each layer holds, a little lower than the one before, so the layers beneath keep their names showing.
const LAYER_TOPS = ['stack:top-20', 'stack:top-30', 'stack:top-40', 'stack:top-50', 'stack:top-60'];
// The gap under each layer equals how much lower the last layer holds (2.5rem a step). A held card lets go when its
// gap meets the end of the stack, so this makes every layer let go together with the last, keeping each strip in its
// place as the stack leaves, instead of sliding into the same slot above the last card.
const LAYER_GAPS = ['', 'stack:mb-10', 'stack:mb-20', 'stack:mb-30', 'stack:mb-40'];
const step = (index: number) => Math.min(index, LAYER_TOPS.length - 1);
const LAYER_LOOKS = [
  { sheet: 'border border-navy/[0.08] bg-white text-navy', muted: 'text-grey', label: 'text-navy/60', chip: 'border-navy/10 bg-warm-white text-navy/80' },
  { sheet: 'bg-navy text-warm-white', muted: 'text-warm-white/70', label: 'text-warm-white/60', chip: 'border-white/10 bg-white/5 text-warm-white/85' },
];

// One layer, as a card in the Home plan stack: it holds under the header while the next slides over it, and sinks back
// as it is covered. Its name strip stays in view, and selecting it brings that layer back to the front.
function LayerCard({ layer, index, count }: { layer: Layer; index: number; count: number }) {
  const look = LAYER_LOOKS[index % 2];
  const last = index === count - 1;
  const start = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: next, offset: ['start end', 'start 96px'] });
  const covered = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.96]);
  const total = layer.groups.reduce((sum, group) => sum + group.items.length, 0);

  const bringForward = () => {
    if (start.current) scrollToElement(start.current);
  };
  // Tabbing back can land on a layer hidden under the next card, so bring it out first.
  const uncover = (event: FocusEvent<HTMLElement>) => {
    if (last || !holder.current || !next.current) return;
    if (!event.target.matches(':focus-visible') || getComputedStyle(holder.current).position !== 'sticky') return;
    if (next.current.getBoundingClientRect().top < holder.current.getBoundingClientRect().bottom) bringForward();
  };

  return (
    <>
      <div ref={start} />
      <div
        ref={holder}
        onFocus={uncover}
        className={cn('stack:sticky', LAYER_TOPS[step(index)], !last && ['mb-4', LAYER_GAPS[step(count - 1) - step(index)] || 'stack:mb-10'])}
      >
        <motion.article
          style={{ '--covered': covered } as unknown as CSSProperties}
          className={cn(
            'origin-top overflow-hidden rounded-3xl shadow-[0_-12px_32px_-20px_rgba(11,31,59,0.35)] stack:min-h-[var(--layer-h)] motion-safe:stack:scale-[var(--covered)]',
            look.sheet,
          )}
        >
          <div data-layer-body>
            <button
              type="button"
              onClick={bringForward}
              aria-label={`Show the ${layer.tier}`}
              className="press group/strip flex min-h-12 w-full items-center justify-between gap-4 px-6 py-3 text-left stack:h-10 stack:min-h-0 stack:py-0 transition duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand lg:px-8"
            >
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand transition-transform duration-300 group-hover/strip:scale-150" />
                <span className="font-display text-[17px] font-medium leading-tight tracking-tight">{layer.tier}</span>
              </span>
              <span className={cn(META, 'shrink-0 whitespace-nowrap tabular-nums', look.label)}>{total} capabilities</span>
            </button>
            <div className="grid gap-6 px-6 pb-7 pt-3 lg:grid-cols-[0.8fr_2fr] lg:gap-10 lg:px-8 lg:pb-8">
              <p className={cn('text-pretty text-base font-light leading-relaxed', look.muted)}>{layer.description}</p>
              <div className={cn('grid gap-5', layer.groups.length > 1 && 'sm:grid-cols-2')}>
                {layer.groups.map((group) => (
                  <div key={group.label}>
                    <p className={cn(META, 'mb-3', look.label)}>{group.label}</p>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className={cn('rounded-full border px-3 py-1.5 text-xs font-medium', look.chip)}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
      <div ref={next} />
    </>
  );
}

// `bordered` draws the hairline that separates two paper sections; leave it off after a navy one.
export function LayerStack({ eyebrow, heading, intro, layers, bordered = true }: Heading & { intro?: string; layers: Layer[]; bordered?: boolean }) {
  // Every layer takes the height of the tallest, as the Home plan cards share one height. With uneven cards the taller
  // ones would let go of the screen first at the end of the stack, and their strips would slide up out of order.
  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const bodies = [...el.querySelectorAll<HTMLElement>('[data-layer-body]')];
    const measure = () => el.style.setProperty('--layer-h', `${Math.max(...bodies.map((body) => body.offsetHeight))}px`);
    measure();
    const observer = new ResizeObserver(measure);
    bodies.forEach((body) => observer.observe(body));
    return () => observer.disconnect();
  }, [layers]);

  return (
    <section aria-label={eyebrow} className={cn('bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20', bordered && 'border-t border-navy/10')}>
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading}>
          {intro && <p className="text-pretty text-base font-light leading-relaxed text-grey">{intro}</p>}
        </SectionHeader>
        <Reveal>
          <div ref={list}>
            {layers.map((layer, i) => (
              <LayerCard key={layer.tier} layer={layer} index={i} count={layers.length} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the plan stack */

export type Plan = { name: string; meta: string; description: string; photo: { src: string; position?: string } };

// Home's stack of bold photo cards, on navy: white and orange sheets that each hold under the header while the next
// slides over and the covered one sinks back. Every card shares one height, and the gap under each equals how much
// lower the last one holds, so the stack leaves the screen in one piece. Phones get a plain column.
const PLAN_TOPS = ['stack:top-20', 'stack:top-24', 'stack:top-28', 'stack:top-32'];
const PLAN_GAPS = ['', 'stack:mb-4', 'stack:mb-8', 'stack:mb-12'];
const PLAN_LOOKS = [
  { sheet: 'bg-white text-navy', label: 'text-navy/60', muted: 'text-grey', cta: PRIMARY },
  {
    sheet: 'bg-brand text-navy',
    label: 'text-navy/70',
    muted: 'text-navy',
    cta: 'press group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition duration-300 hover:bg-warm-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
  },
];

function PlanCard({ plan, index, count, cta, onPick }: { plan: Plan; index: number; count: number; cta: string; onPick?: (name: string) => void }) {
  const look = PLAN_LOOKS[index % 2];
  const last = index === count - 1;
  const next = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: next, offset: ['start end', 'start 96px'] });
  const covered = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.94]);
  const step = (i: number) => Math.min(i, PLAN_TOPS.length - 1);

  return (
    <>
      <div className={cn('stack:sticky', PLAN_TOPS[step(index)], !last && ['mb-4', PLAN_GAPS[step(count - 1) - step(index)] || 'stack:mb-4'])}>
        <motion.article
          style={{ '--covered': covered } as unknown as CSSProperties}
          className={cn(
            'group grid origin-top overflow-hidden rounded-3xl shadow-[0_-12px_32px_-20px_rgba(11,31,59,0.35)] motion-safe:stack:scale-[var(--covered)] lg:h-[min(calc(100svh-8rem),32rem)] lg:grid-cols-2',
            look.sheet,
          )}
        >
          <div className="flex flex-col justify-between gap-6 p-6 lg:p-8">
            <div>
              <p className={cn(META, 'tabular-nums', look.label)}>{plan.meta}</p>
              <h3 className="mt-3 text-balance font-display text-3xl font-medium leading-[1.05] tracking-tight md:text-5xl">{plan.name}</h3>
              <p className={cn('mt-4 text-pretty text-base font-light leading-relaxed', look.muted)}>{plan.description}</p>
            </div>
            <div>
              <a
                href="#get-started"
                onClick={(event) => {
                  const target = document.getElementById('get-started');
                  if (!target) return;
                  event.preventDefault();
                  onPick?.(plan.name);
                  scrollToElement(target);
                }}
                className={look.cta}
              >
                {cta}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <div className="relative order-first h-56 overflow-hidden md:h-72 lg:order-none lg:h-auto">
            <Image
              src={plan.photo.src}
              alt=""
              fill
              loading="eager"
              sizes="(min-width: 1024px) 576px, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              style={{ objectPosition: plan.photo.position }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />
          </div>
        </motion.article>
      </div>
      <div ref={next} />
    </>
  );
}

// `cta` labels each card's button, which carries that plan down into the enquiry through `onPick`.
export function PlanStack({ eyebrow, heading, items, cta = 'Start the conversation', onPick }: Heading & { items: Plan[]; cta?: string; onPick?: (name: string) => void }) {
  return (
    <section aria-label={eyebrow} className="relative overflow-clip bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
      <NavyBackdrop />
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading} />
        <Reveal>
          {items.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} count={items.length} cta={cta} onPick={onPick} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the operators */

const UNDERLINED =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-navy/30 underline-offset-4 transition-colors duration-300 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-brand';

// The partners, as on the Home hero's operator strip, for a section about the whole team.
function TeamCard({ body }: { body: string }) {
  return (
    <Reveal className="rounded-2xl border border-navy/[0.08] bg-white p-6 sm:p-8">
      <Link href="/team" aria-label="The operator team" className="group relative flex w-fit items-center gap-4 before:absolute before:-inset-y-2 before:inset-x-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <span className="flex -space-x-2 sm:-space-x-2.5">
          {PARTNER_FACES.map((face, i) => (
            <span
              key={face.name}
              className="relative size-8 overflow-hidden rounded-full ring-2 ring-white transition-transform duration-300 group-hover:[translate:var(--fan)_-2px] sm:size-11"
              style={{ ['--fan' as string]: `${(i - PARTNER_FACES.length + 1) * 4}px` }}
            >
              <Image src={face.image} alt={face.name} fill sizes="44px" className="object-cover object-top" />
            </span>
          ))}
        </span>
      </Link>
      <h3 className="mt-6 font-display text-2xl font-medium leading-tight tracking-tight">Maxinor Team</h3>
      <p className="mt-4 text-pretty text-base font-light leading-relaxed text-grey">{body}</p>
      <Link href="/team" className={cn(UNDERLINED, 'mt-4')}>
        Meet the operator team
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </Link>
    </Reveal>
  );
}

// Named operators, each with their portrait and links; or, when no one operator leads the work, the team as a whole.
export function Operators({ eyebrow, heading, people = [], team }: Heading & { people?: Person[]; team?: string }) {
  return (
    <section aria-label={eyebrow} className="bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <SectionHeader eyebrow={eyebrow} parts={heading} className="mb-0" />
        <div className="grid gap-4 lg:gap-5">
          {team && <TeamCard body={team} />}
          {people.map((op) => (
            <Reveal key={op.slug} className="flex flex-col gap-6 rounded-2xl border border-navy/[0.08] bg-white p-6 sm:flex-row sm:items-start sm:p-8">
              <Image src={op.image} alt={op.name} width={144} height={180} className="h-44 w-36 shrink-0 rounded-xl object-cover object-top" />
              <div>
                <p className={cn(META, 'text-navy/60')}>{op.bg}</p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight">{op.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand">{op.role}</p>
                <p className="mt-4 text-pretty text-base font-light leading-relaxed text-grey">{op.depth}</p>
                <div className="mt-4 flex flex-wrap gap-x-5">
                  <Link href={getTeamLinkedIn(op.slug)} target="_blank" rel="noopener noreferrer" className={UNDERLINED}>
                    LinkedIn
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </Link>
                  <Link href={`/team#${op.slug}`} className={UNDERLINED}>
                    Read the biography
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ closing */

const REACH = [
  { label: 'Email', value: 'mango@mlabs.co.in', href: 'mailto:mango@mlabs.co.in' },
  { label: 'Meet', value: 'The operator team', href: '/team' },
];

// The Home close: the invitation on the left and the short enquiry on the right, already marked with what this page
// is about. `note` is an optional second, smaller paragraph.
export function ClosingEnquiry({
  eyebrow,
  heading,
  body,
  note,
  interest,
  bordered = true,
}: Heading & { body: string; note?: string; interest?: string; bordered?: boolean }) {
  return (
    <section
      id="get-started"
      aria-label={eyebrow}
      className={cn('relative scroll-mt-16 overflow-clip bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20', bordered && 'border-t border-navy/10')}
    >
      <CompassRing
        spin
        className="absolute left-1/2 top-1/2 w-[min(140vw,760px)] -translate-x-1/2 -translate-y-1/2 text-navy opacity-15 lg:left-auto lg:right-[-4%] lg:w-[min(52vw,90svh,760px)] lg:translate-x-0 lg:opacity-40"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal>
          <SectionHeader eyebrow={eyebrow} parts={heading} className="mb-5" />
          <p className="max-w-xl text-pretty text-base font-light leading-relaxed text-grey">{body}</p>
          {note && <p className="mt-4 max-w-xl text-pretty text-sm leading-snug text-grey/80">{note}</p>}
          <div className="mt-8 grid max-w-xl grid-cols-1 divide-y divide-navy/10 border-y border-navy/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {REACH.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="press group/row flex items-center justify-between gap-3 py-3 transition duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 sm:first:pl-0"
              >
                <span>
                  <span className={cn(META, 'block text-navy/60')}>{item.label}</span>
                  <span className="text-sm font-medium">{item.value}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-navy/40 transition duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-brand"
                />
              </Link>
            ))}
          </div>
        </Reveal>
        <div className="rounded-2xl border border-navy/[0.08] bg-white p-6 shadow-[0_12px_24px_-16px_rgba(11,31,59,0.35)] transition-colors duration-300 focus-within:border-brand/40 sm:p-8">
          <ContactForm endpoint={withBasePath('/api/contact', configuredBasePath)} compact interest={interest} changeHref={null} />
        </div>
      </div>
    </section>
  );
}
