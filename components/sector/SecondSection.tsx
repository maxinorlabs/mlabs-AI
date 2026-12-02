'use client';

// The section after a sector page's opening, in one of three designs picked per page on 2 Dec 2026 from the options
// built on 27 Nov: the founder quotes (or, on the standard pages, what we fix) as a team inbox, a pinned scroll stage,
// or the sector photo split into panels that turn over. Each page names its design in sectorPages.ts (`second`).

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { LayoutGroup, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, Check, MessagesSquare, ListChecks } from 'lucide-react';
import { SectionHeader } from '@/components/home/SectionHeader';
import { META } from '@/components/inner/InnerSections';
import { HoldBar } from '@/components/motion/HoldBar';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { Reveal } from '@/components/motion/Reveal';
import type { TextPart } from '@/components/motion/RevealText';
import { useScrub } from '@/components/motion/useScrub';
import { useTurning } from '@/components/motion/useTurning';
import type { SectorPageData } from './sectorPages';
import { EASE_OUT, SETTLE } from '@/lib/motion';
import { sectors } from '@/lib/sectors';
import { scrollToElement, scrollToY } from '@/lib/smooth-scroll';
import { cn } from '@/lib/utils';

type Photo = { src: string; position?: string };
type Props = { id: string; name: string; sector: string; kind: 'quote' | 'fix'; eyebrow: string; heading: TextPart[]; items: string[]; photo: Photo };

const pad = (n: number) => String(n).padStart(2, '0');

// Straight quotes round the copy become curly ones, as on the live quote grid.
const curly = (text: string) => text.replace(/^"/, '“').replace(/"$/, '”');

// The figures inside an item ("₹100 Cr", "60%", "15 hospital clients") pick up the brand colour, so the eye lands on
// the number first. "Tier 2" is a name, not a figure, and neither is a digit inside a word ("D2C", "B2B").
const FIGURE = /((?<!Tier )(?<![A-Za-z\d])(?:₹\s?)?\d[\d,.]*(?:\s?(?:Cr|%|x))?(?![A-Za-z]))/g;
function Marked({ text }: { text: string }) {
  const parts = curly(text).split(FIGURE);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-brand">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

const goToEnquiry = () => {
  const target = document.getElementById('get-started');
  if (target) scrollToElement(target);
};

/* ------------------------------------------------------------------ shared navy surface */

// The navy section with Home's ink reveal. `overflow-clip` rather than hidden, so a stage inside can still hold in
// place while the page scrolls.
function InkSection({ eyebrow, className, style, sectionRef, children }: { eyebrow: string; className?: string; style?: CSSProperties; sectionRef?: React.RefObject<HTMLElement | null>; children: ReactNode }) {
  const ownRef = useRef<HTMLElement>(null);
  const ref = sectionRef ?? ownRef;
  const reduceMotion = useReducedMotion();
  const progress = useScrub(ref, ['start end', 'start 15%']);
  const clipPath = useTransform(progress, (p) => (reduceMotion || p > 0.995 ? 'none' : `circle(${(p * 150).toFixed(2)}% at 76% 0%)`));
  return (
    <motion.section ref={ref} style={{ ...style, clipPath }} aria-label={eyebrow} className={cn('relative overflow-clip bg-navy text-warm-white', className)}>
      <NavyBackdrop />
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ option A: the inbox */

// How long the inbox waits before the first message arrives, and between the ones after it.
const FIRST_MS = 700;
const ARRIVE_MS = 1500;
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
// A slightly different framing of the photo for each arrival, so the picture moves with the sheet.
const FRAMES = [
  { scale: 1.04, x: '0%', y: '0%' },
  { scale: 1.1, x: '-3%', y: '-2%' },
  { scale: 1.08, x: '3%', y: '-1%' },
  { scale: 1.12, x: '-2%', y: '2%' },
  { scale: 1.06, x: '2%', y: '1%' },
  { scale: 1.1, x: '0%', y: '-2%' },
];

// The founder quotes as a team inbox: once the section is in view, the messages arrive one at a time after a typing
// pause, then the inbox rests with all of them read. On the standard pages the same sheet is a fix list, whose items
// tick off one at a time. Every message has its place from the start, so the sheet never changes height.
function InboxOption({ kind, items, name, sector, photo, eyebrow, heading }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [arrived, setArrived] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion || arrived >= items.length) return;
    const id = window.setTimeout(() => setArrived((a) => a + 1), arrived === 0 ? FIRST_MS : ARRIVE_MS);
    return () => window.clearTimeout(id);
  }, [inView, reduceMotion, arrived, items.length]);

  const count = reduceMotion ? items.length : arrived;
  const working = !reduceMotion && inView && count < items.length;
  const frame = FRAMES[Math.min(count, FRAMES.length - 1)];
  const quote = kind === 'quote';

  return (
    <InkSection eyebrow={eyebrow} className="px-6 py-16 md:px-12 md:py-20">
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading} />
        <Reveal>
          <div ref={ref} className="grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-5">
            {/* The sheet */}
            <div className="flex flex-col overflow-hidden rounded-3xl bg-warm-white text-navy">
              <div className="flex items-center justify-between gap-4 border-b border-navy/10 px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-warm-white">
                    {quote ? <MessagesSquare aria-hidden="true" className="size-4" /> : <ListChecks aria-hidden="true" className="size-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[17px] font-medium leading-tight tracking-tight">{quote ? `Founders · ${name}` : `Fix list · ${name}`}</p>
                    <p className="text-sm leading-snug text-grey/80" aria-live="polite">
                      {quote ? (working ? 'A founder is typing…' : `${count} new this week`) : `${count} of ${items.length} fixed`}
                    </p>
                  </div>
                </div>
                {quote ? (
                  <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-navy tabular-nums">{count}</span>
                ) : (
                  // How much of the list is done, as a short bar
                  <span aria-hidden="true" className="relative h-1.5 w-20 overflow-hidden rounded-full bg-navy/10">
                    <span className="absolute inset-0 origin-left bg-brand transition-transform duration-500 ease-out" style={{ transform: `scaleX(${count / items.length})` }} />
                  </span>
                )}
              </div>

              {quote ? (
                <ol className="flex-1 space-y-4 px-5 py-5">
                  {items.map((item, i) => (
                    <li key={item} className="relative">
                      <div className={cn('transition-[opacity,visibility,translate] duration-500 ease-out', i < count ? 'opacity-100' : 'invisible translate-y-2 opacity-0')}>
                        <p className={cn(META, 'mb-1.5 text-grey/70')}>
                          Founder · {DAYS[i % DAYS.length]}
                        </p>
                        <p className="w-fit max-w-[34rem] rounded-2xl bg-[#EFF1F3] px-4 py-3 font-display text-[17px] font-medium leading-snug tracking-tight text-navy">
                          <Marked text={item} />
                        </p>
                      </div>
                      {/* The typing pause before this message, in its own place */}
                      {working && i === count && (
                        <span aria-hidden="true" className="absolute left-0 top-6 flex gap-1 rounded-2xl bg-[#EFF1F3] px-4 py-3.5">
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              className="size-1.5 rounded-full bg-navy/50"
                              animate={{ opacity: [0.25, 1, 0.25] }}
                              transition={{ duration: 0.9, delay: dot * 0.15, ease: EASE_OUT, repeat: 1 }}
                            />
                          ))}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <ol className="flex-1 divide-y divide-navy/10 px-5 py-2">
                  {items.map((item, i) => {
                    const done = i < count;
                    const now = working && i === count;
                    return (
                      <li key={item} className="flex items-start gap-4 py-4">
                        <span className={cn('relative mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition duration-300', done ? 'border-brand bg-brand' : 'border-navy/20 bg-white')}>
                          {done && (
                            <motion.span initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SETTLE}>
                              <Check aria-hidden="true" className="size-3.5 text-navy" strokeWidth={3} />
                            </motion.span>
                          )}
                        </span>
                        <p className={cn('min-w-0 flex-1 text-pretty font-display text-[17px] font-medium leading-snug tracking-tight transition-colors duration-300', done ? 'text-navy' : 'text-navy/50')}>
                          {item}
                        </p>
                        <span
                          className={cn(
                            META,
                            'mt-1 shrink-0 tabular-nums transition-colors duration-300',
                            done ? 'text-navy' : now ? 'text-brand' : 'text-grey/50',
                          )}
                        >
                          {done ? 'Fixed' : now ? 'Fixing' : 'Open'}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}

              {/* The one thing to do: bring your own */}
              <button
                type="button"
                onClick={goToEnquiry}
                className="press group mx-5 mb-5 flex items-center justify-between gap-3 rounded-full border border-navy/15 bg-white py-1.5 pl-5 pr-1.5 text-left text-sm text-grey/80 transition duration-300 hover:border-navy/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span>{quote ? 'Sound familiar? Tell us yours' : 'Stuck on one of these? Tell us'}</span>
                <span className="grid size-9 place-items-center rounded-full bg-brand text-navy transition duration-300 group-hover:bg-brand/90">
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>

            {/* The photo, moving a little with every arrival */}
            <div aria-hidden="true" className="relative h-64 overflow-hidden rounded-3xl sm:h-80 lg:h-auto lg:min-h-[26rem]">
              <motion.div className="absolute inset-0" animate={reduceMotion ? undefined : { scale: frame.scale, x: frame.x, y: frame.y }} transition={{ duration: 1.5, ease: EASE_OUT }}>
                <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
              </motion.div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className={cn(META, 'mb-1 text-warm-white/70')}>{sector}</p>
                <p className="font-display text-3xl font-medium text-warm-white">{name}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </InkSection>
  );
}

/* ------------------------------------------------------------------ option B: the scroll stage */

// How much scrolling each item holds the stage for, as a share of the screen.
const STEP_SVH = 60;

// How strongly item `i` shows at a point of the scroll: it fades in as its stretch begins and out as it ends, so two
// never overlap. The first shows from the start and the last holds to the end.
function useShown(progress: MotionValue<number>, i: number, n: number) {
  const step = 1 / n;
  const fade = step * 0.1;
  const inputs: number[] = [];
  const outputs: number[] = [];
  if (i === 0) {
    inputs.push(0);
    outputs.push(1);
  } else {
    inputs.push(i * step - fade, i * step + fade);
    outputs.push(0, 1);
  }
  if (i === n - 1) {
    inputs.push(1);
    outputs.push(1);
  } else {
    inputs.push((i + 1) * step - fade, (i + 1) * step + fade);
    outputs.push(1, 0);
  }
  return useTransform(progress, inputs, outputs);
}

// One word inking in as the scroll reaches it.
function InkWord({ progress, from, to, children }: { progress: MotionValue<number>; from: number; to: number; children: ReactNode }) {
  const opacity = useTransform(progress, [from, to], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

// The words of one item, inking in one after another over the first half of its stretch. The first item is already
// written when the stage arrives.
function StageItem({ text, i, n, progress }: { text: string; i: number; n: number; progress: MotionValue<number> }) {
  const shown = useShown(progress, i, n);
  const y = useTransform(shown, [0, 1], [16, 0]);
  const parts = curly(text).split(FIGURE);
  // Split into words, keeping each figure as one word and remembering which words are figures.
  const words = parts.flatMap((part, k) => (k % 2 ? [{ word: part, figure: true }] : part.split(/(?<=\s)/).filter(Boolean).map((word) => ({ word, figure: false }))));
  const start = i === 0 ? -1 : (i + 0.05) / n;
  const span = 0.5 / n;
  return (
    <motion.div style={{ opacity: shown, y }} className="col-start-1 row-start-1 self-end">
      <p className={cn(META, 'mb-3 tabular-nums text-warm-white/70')}>
        {pad(i + 1)} / {pad(n)}
      </p>
      <p className="max-w-3xl text-balance font-display text-2xl font-medium leading-tight tracking-tight text-warm-white md:text-4xl">
        {words.map(({ word, figure }, k) => (
          <InkWord key={k} progress={progress} from={start + (k / words.length) * span} to={start + ((k + 1) / words.length) * span}>
            <span className={figure ? 'text-brand' : undefined}>{word}</span>
          </InkWord>
        ))}
      </p>
    </motion.div>
  );
}

// On desktop the section holds while scrolling walks the stage through the items: each one inks in word by word
// over the photo, which slowly pushes in. The numbers on the right show where you are and jump to an item. On phones
// and for reduced motion it is the photo with the items as a plain list.
function StageOption({ kind, items, name, photo, eyebrow, heading }: Props) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(false);
  const n = items.length;

  useLayoutEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const pinned = wide && !reduceMotion;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });
  const scale = useTransform(progress, [0, 1], [1.04, 1.2]);
  const x = useTransform(progress, [0, 1], ['0%', '-4%']);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (p) => setActive(Math.min(n - 1, Math.max(0, Math.floor(p * n + 0.0001)))));

  // Jump to where item i is fully written.
  const goTo = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const range = section.offsetHeight - window.innerHeight;
    scrollToY(top + range * Math.min(1, (i + 0.6) / n));
  };

  if (!pinned) {
    return (
      <InkSection eyebrow={eyebrow} sectionRef={sectionRef} className="px-6 py-16 md:px-12 md:py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <SectionHeader eyebrow={eyebrow} parts={heading} />
          <Reveal>
            <div className="relative h-56 overflow-hidden rounded-3xl sm:h-72">
              <Image src={photo.src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: photo.position }} />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
              <p className="absolute bottom-5 left-6 font-display text-2xl font-medium text-warm-white">{name}</p>
            </div>
            <ol className="mt-4 border-t border-white/15">
              {items.map((item, i) => (
                <li key={item} className="flex gap-4 border-b border-white/15 py-5">
                  <span className={cn(META, 'mt-1 shrink-0 tabular-nums text-brand')}>{pad(i + 1)}</span>
                  <p className="text-pretty font-display text-[17px] font-medium leading-snug tracking-tight text-warm-white">
                    <Marked text={item} />
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </InkSection>
    );
  }

  return (
    <InkSection eyebrow={eyebrow} sectionRef={sectionRef} style={{ height: `calc(100svh - 4rem + ${n * STEP_SVH}svh)` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-center px-6 md:px-12">
        <div className="relative mx-auto w-full max-w-6xl">
          <SectionHeader eyebrow={eyebrow} parts={heading} className="mb-[clamp(16px,3.5svh,36px)]">
            <p className={cn(META, 'text-warm-white/40')}>Scroll to move along ↓</p>
          </SectionHeader>

          <div className="relative h-[clamp(280px,calc(100svh-17rem),520px)] overflow-hidden rounded-3xl">
            <motion.div aria-hidden="true" className="absolute inset-0" style={{ scale, x }}>
              <Image src={photo.src} alt="" fill sizes="(min-width: 1200px) 1150px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-navy/35" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />

            {/* Every item shares one cell at the foot of the stage */}
            <div className="absolute inset-0 grid p-6 pr-24 sm:p-10 sm:pr-28">
              {items.map((item, i) => (
                <StageItem key={item} text={item} i={i} n={n} progress={progress} />
              ))}
            </div>

            {/* Where you are, and a way to jump */}
            <LayoutGroup id="stage-index">
              <ol className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-1 sm:right-6">
                {items.map((item, i) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`${kind === 'quote' ? 'Quote' : 'Fix'} ${i + 1}`}
                      aria-current={active === i}
                      className={cn(
                        META,
                        'press relative grid size-11 place-items-center rounded-full tabular-nums transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                        active === i ? 'text-navy' : 'text-warm-white/60 hover:text-warm-white',
                      )}
                    >
                      {active === i && <motion.span aria-hidden="true" layoutId="stage-marker" transition={SETTLE} className="absolute inset-1 z-10 rounded-full bg-brand" />}
                      <span className="relative z-10">{pad(i + 1)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </LayoutGroup>
          </div>
        </div>
      </div>
    </InkSection>
  );
}

/* ------------------------------------------------------------------ option C: the split photo */

const FLIP_HOLD_MS = 3200;

// The sector's photo cut into one panel per item. Each panel turns over to show its item on the back, one at a time,
// and between rounds every panel faces front again so the photo reads whole. Pointing at a panel turns it; the
// pointer over the set pauses the turning. On phones the panels are strips, one under another.
function SplitOption({ kind, items, name, sector, photo, eyebrow, heading }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const n = items.length;
  // Step 0 is the whole photo; step i + 1 turns panel i.
  const { index: step, turn, pick, holdProps, turning, holdMs } = useTurning({ count: n + 1, holdMs: FLIP_HOLD_MS, firstHoldMs: 2000, ref });
  const flipped = step - 1;
  const long = Math.max(...items.map((item) => item.length)) > 72;

  return (
    <InkSection eyebrow={eyebrow} className="px-6 py-16 md:px-12 md:py-20">
      <div className="relative mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading}>
          <p className="text-sm leading-snug text-warm-white/70 text-pretty">Point at a panel, or tap it, to turn it over.</p>
        </SectionHeader>
        <Reveal>
          <div ref={ref} {...holdProps}>
            <LayoutGroup id="split-panels">
              <div className="flex flex-col gap-2 sm:flex-row" style={{ '--gap': '0.5rem', '--n': n } as CSSProperties}>
                {items.map((item, i) => {
                  const on = flipped === i;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${kind === 'quote' ? 'Quote' : 'Fix'} ${i + 1}: ${curly(item)}`}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && pick(i + 1)}
                      onFocus={() => pick(i + 1)}
                      onClick={() => pick(on ? 0 : i + 1)}
                      style={{ '--i': i } as CSSProperties}
                      className="press group relative h-44 w-full transition-[scale] duration-200 [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-[clamp(300px,52svh,440px)] sm:w-auto sm:flex-1"
                    >
                      {on && <motion.span aria-hidden="true" layoutId="split-marker" transition={SETTLE} className="absolute inset-x-0 -top-2 z-10 h-0.5 bg-brand" />}
                      {on && turning && <HoldBar turn={turn} holdMs={holdMs} track="bg-white/10" className="inset-x-0 -bottom-2" />}
                      <span
                        className={cn(
                          'absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none motion-reduce:[transform:rotateY(180deg)]',
                          on && '[transform:rotateY(180deg)]',
                        )}
                      >
                        {/* Front: this panel's slice of the one photo */}
                        <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-2xl [backface-visibility:hidden]">
                          <span className="absolute inset-x-0 top-[calc(var(--i)*-1*(100%_+_var(--gap)))] h-[calc(var(--n)*100%_+_(var(--n)_-_1)*var(--gap))] sm:inset-x-auto sm:inset-y-0 sm:left-[calc(var(--i)*-1*(100%_+_var(--gap)))] sm:top-0 sm:h-full sm:w-[calc(var(--n)*100%_+_(var(--n)_-_1)*var(--gap))]">
                            <Image src={photo.src} alt="" fill sizes="(min-width: 1200px) 1150px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
                          </span>
                          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/80 to-navy/0" />
                          <span className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />
                          <span className="absolute bottom-4 left-4 font-display text-3xl font-medium leading-none tracking-tight text-warm-white tabular-nums sm:bottom-5 sm:left-5">{pad(i + 1)}</span>
                        </span>
                        {/* Back: the item */}
                        <span className="absolute inset-0 flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-warm-white p-4 text-left text-navy [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5">
                          <span className={cn(META, 'tabular-nums text-brand')}>
                            {pad(i + 1)} / {pad(n)}
                          </span>
                          <span
                            className={cn(
                              'text-pretty font-display font-medium tracking-tight',
                              long ? 'text-[17px] leading-snug' : 'text-2xl leading-tight',
                            )}
                          >
                            <Marked text={item} />
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
              <p className={cn(META, 'text-warm-white/50')}>{sector}</p>
              <p className="font-display text-[17px] font-medium tracking-tight text-warm-white">{name}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </InkSection>
  );
}

/* ------------------------------------------------------------------ the section */

export type SecondDesign = 'inbox' | 'stage' | 'split';

// The founder quotes on a full page; the fixes from lib/sectors.ts on a standard one.
export function SecondSection({ page, design = 'inbox' }: { page: SectorPageData; design?: SecondDesign }) {
  const sector = sectors.find((s) => s.id === page.id)!;
  const base = { id: page.id, name: page.name, sector: sector.sector, photo: page.hero.photo };
  const props: Props = page.quotes
    ? { ...base, kind: 'quote', eyebrow: page.quotes.eyebrow, heading: page.quotes.heading, items: page.quotes.items }
    : { ...base, kind: 'fix', eyebrow: sector.sector, heading: [{ text: 'What we fix ' }, { text: `in ${page.name}.`, className: 'text-brand' }], items: sector.capabilities };
  if (design === 'stage') return <StageOption {...props} />;
  if (design === 'split') return <SplitOption {...props} />;
  return <InboxOption {...props} />;
}
