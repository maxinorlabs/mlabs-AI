'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { HeroCompass } from '@/components/Compass';
import { HeroIntro } from '@/components/home/HeroIntro';
import { Magnetic } from '@/components/motion/Magnetic';
import { trackSpotlight } from '@/lib/spotlight';
import { EASE_OUT } from '@/lib/motion';

// The three ways in. Each is a bearing on the hero compass: hovering or focusing one swings the needle to it.
const ROUTES = [
  { label: 'Venture Build', href: '/build', bearing: 300, line: 'Idea to launch in 90 days, with operators embedded.' },
  { label: 'Venture Scale', href: '/scale', bearing: 0, line: 'Operators inside your startup. Not advisors, not consultants.' },
  { label: 'Venture Invest', href: '/invest', bearing: 60, line: 'Deal flow where we already know the business works.' },
];

// The headline turns, like the compass: the studio's positioning first, then each way in, Build, Scale and Invest,
// each from the Website Content Refresh draft. As it turns, the needle swings to that bearing. `route` is the
// index in ROUTES, or null for the positioning, where the needle rests on north.
type Slide = { route: number | null; lines: { words: string[]; className: string }[] };
const SLIDES: Slide[] = [
  {
    route: null,
    lines: [
      { words: ["India's", '1st'], className: 'text-navy' },
      { words: ['Operator-Led', 'AI'], className: 'headline-shimmer' },
      { words: ['Venture', 'Studio'], className: 'headline-shimmer' },
    ],
  },
  {
    route: 0,
    lines: [
      { words: ['Build.'], className: 'text-navy' },
      { words: ['From', 'zero', 'to', 'one.'], className: 'headline-shimmer' },
    ],
  },
  {
    route: 1,
    lines: [
      { words: ['Scale.'], className: 'text-navy' },
      { words: ['From', 'product-market', 'fit', 'to', 'capital-efficient', 'growth.'], className: 'headline-shimmer' },
    ],
  },
  {
    route: 2,
    lines: [
      { words: ['Invest.'], className: 'text-navy' },
      { words: ['Capital', 'that', 'follows', 'execution.'], className: 'headline-shimmer' },
    ],
  },
];
// How long each headline holds. The positioning is the message the visitor must take away, so it holds twice as long.
const HOLD_MS = 2000;
const holdFor = (slide: number) => (slide === 0 ? HOLD_MS * 2 : HOLD_MS);
// The first turn waits for the opening to settle.
const FIRST_TURN_MS = 2600;

const TAGLINE = 'Operators backing entrepreneurs';
// The companies the operators come from, as a strip of names along the foot of the hero: proof, not a sentence.
const FROM = ['Microsoft', 'ZEE5', 'Future Group', 'ITC', 'Paytm', "Standard Chartered's SOLV"];

// Contour lines around the compass, like depth lines on a chart: gently irregular rings, fixed (not random)
// so server and client draw the same paths.
const CONTOURS = Array.from({ length: 7 }, (_, k) => {
  const base = 120 + k * 46;
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = (i / 96) * Math.PI * 2;
    const r = base * (1 + 0.055 * Math.sin(3 * t + k * 0.8) + 0.03 * Math.sin(5 * t + k * 1.9));
    return `${(r * Math.cos(t)).toFixed(1)},${(r * Math.sin(t)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
});

// Each word settles up into place, one after another. Pure CSS, and the words are never hidden or clipped,
// so the first headline is painted on the first frame (it is the page's largest element, so this keeps LCP fast).
// Every headline sits in the same grid cell, so the hero keeps the height of the tallest and never jumps; the one
// showing fades in word by word while the last one fades out. `turn` restarts the words' animation on each turn.
function Headline({ slide, turn }: { slide: number; turn: number }) {
  return (
    <h1 className="mb-[clamp(12px,2.6svh,28px)] grid text-[clamp(38px,min(6.4vw,7.6svh),84px)] leading-[1.02] font-display font-medium tracking-[-0.03em]">
      {SLIDES.map((item, s) => {
        let index = 0;
        const on = slide === s;
        return (
          <span
            key={s}
            // Only the positioning is the page's heading for search engines and screen readers.
            aria-hidden={s === 0 ? undefined : true}
            className={`col-start-1 row-start-1 self-end transition-[opacity,visibility] duration-300 ease-out ${on ? 'opacity-100' : 'invisible opacity-0'}`}
          >
            {item.lines.map((line, l) => (
              <span key={l} className="block">
                {line.words.map((word, w) => {
                  const delay = (turn === 0 ? 120 : 0) + index++ * 70;
                  return (
                    <span key={w}>
                      <span
                        key={on ? turn : 'rest'}
                        className={`inline-block ${on ? 'animate-settle' : ''} ${line.className}`}
                        // The second delay times the shimmer so it travels across the words left to right.
                        style={{ animationDelay: `${delay}ms, ${(turn === 0 ? 900 : 300) + index * 90}ms` }}
                      >
                        {word}
                      </span>
                      {w < line.words.length - 1 && ' '}
                    </span>
                  );
                })}
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}

// One contour ring. Draws in once, then drifts with the pointer by its depth, so the rings move apart in parallax.
function Contour({ d, k, px, py }: { d: string; k: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const depth = (k + 1) / CONTOURS.length;
  const x = useTransform(px, (v) => v * depth * 28);
  const y = useTransform(py, (v) => v * depth * 28);
  return (
    <motion.path
      d={d}
      style={{ x, y }}
      stroke={k === 2 ? 'var(--color-brand)' : 'var(--color-navy)'}
      strokeOpacity={k === 2 ? 0.45 : 0.1 + (CONTOURS.length - k) * 0.012}
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.6, delay: 0.2 + k * 0.09, ease: EASE_OUT }}
    />
  );
}

// One cell of the route selector. A navy fill rises from the bottom on hover; the arrow lifts out.
function RouteCell({
  route,
  index,
  onActive,
  current,
  turn,
  holdMs,
}: {
  route: (typeof ROUTES)[number];
  index: number;
  onActive: (i: number | null) => void;
  /** True while the turning headline is on this route. */
  current: boolean;
  turn: number;
  /** How long the headline holds, for the bar that fills while it does. 0 when the headline is not turning. */
  holdMs: number;
}) {
  return (
    <Link
      href={route.href}
      onMouseEnter={() => onActive(index)}
      onMouseLeave={() => onActive(null)}
      onFocus={() => onActive(index)}
      onBlur={() => onActive(null)}
      className="press group relative flex flex-1 items-center gap-5 overflow-hidden px-5 py-3 text-navy outline-none transition duration-300 focus-visible:text-warm-white hover:text-warm-white sm:flex-col sm:items-start sm:gap-[clamp(6px,1.6svh,14px)] sm:py-[clamp(10px,1.8svh,16px)]"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100 ${
          index === 0 ? 'bg-brand' : 'bg-navy'
        }`}
      />
      <span className="relative flex items-center justify-end gap-4 sm:w-full">
        <ArrowUpRight
          aria-hidden="true"
          className="hidden size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
        />
      </span>
      <span className={`relative whitespace-nowrap text-base font-semibold tracking-tight transition-colors duration-300 md:text-[17px] ${current ? 'text-brand group-hover:text-warm-white' : ''}`}>{route.label}</span>
      <ArrowUpRight aria-hidden="true" className="relative ml-auto h-4 w-4 sm:hidden" />
      {/* While the headline is on this route, a bar fills along the cell's foot for as long as it holds */}
      {current && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand/15">
          <span
            key={turn}
            className="block h-full origin-left bg-brand"
            style={holdMs ? { animation: `hero-hold ${holdMs}ms linear both` } : undefined}
          />
        </span>
      )}
    </Link>
  );
}

/** `onDiscovery` picks Discovery for the enquiry form at the foot of the page and glides there. */
export function HomeHero({ onDiscovery, operatorsHref = '/team' }: { onDiscovery?: () => void; operatorsHref?: string } = {}) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Scrolling away: the copy lifts and fades, the compass turns and the contours open out.
  // Reduced motion flattens every range, so the markup is identical either way (no hydration mismatch).
  const still = reduceMotion ?? false;
  const contentY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, still ? 1 : 0]);
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 35]);
  const contourScale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 1.35]);
  const dialY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 80]);

  // Pointer position across the hero, -1…1 on each axis, eased, for the contour parallax.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 50, damping: 18 });
  const py = useSpring(rawY, { stiffness: 50, damping: 18 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
      rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [rawX, rawY, reduceMotion]);

  // The turning headline. It turns on its own every HOLD_MS, and pauses while a route is pointed at or focused, while
  // the hero is off screen, and for reduced motion, which keeps the positioning.
  const [slide, setSlide] = useState(0);
  const [turn, setTurn] = useState(0);
  const inView = useInView(ref, { amount: 0.4 });
  const turning = !reduceMotion && inView && active === null;
  useEffect(() => {
    if (!turning) return;
    const id = setTimeout(
      () => {
        setSlide((s) => (s + 1) % SLIDES.length);
        setTurn((t) => t + 1);
      },
      turn === 0 ? FIRST_TURN_MS : holdFor(slide),
    );
    return () => clearTimeout(id);
  }, [turning, slide, turn]);

  // Pointing at a route shows its headline and swings the needle there at once; the turning carries on from it.
  const pointAt = (i: number | null) => {
    setActive(i);
    if (i === null || reduceMotion) return;
    const s = SLIDES.findIndex((item) => item.route === i);
    if (s >= 0 && s !== slide) {
      setSlide(s);
      setTurn((t) => t + 1);
    }
  };

  const shown = active ?? SLIDES[slide].route;
  const bearing = shown === null || reduceMotion ? null : ROUTES[shown].bearing;

  return (
    <>
    <HeroIntro />
    <section
      ref={ref}
      onPointerMove={trackSpotlight}
      className="hero-await group/hero relative flex min-h-[calc(100svh-4rem)] xl:h-[calc(100svh-4rem)] xl:min-h-[480px] flex-col overflow-hidden bg-warm-white text-navy"
    >
      {/* Paper: fine navy dot grid fading to the edges, lit orange around the pointer, and a little grain */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 animate-fade"
        style={{ backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.16) 1px, transparent 1.4px)' }}
      />
      <div aria-hidden="true" className="hero-grid hero-grid-lit pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="grain absolute inset-0 opacity-[0.35] mix-blend-multiply" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-6 py-[clamp(16px,5svh,64px)] xl:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10">
          <Headline slide={slide} turn={turn} />
          <p className="mb-[clamp(16px,4.4svh,44px)] max-w-xl animate-rise text-pretty text-[clamp(17px,min(2.4vw,3svh),24px)] font-semibold leading-relaxed text-navy/80 [animation-delay:560ms]">
            {TAGLINE}
          </p>

          <nav
            aria-label="Ways to work with Maxinor"
            className="flex max-w-xl animate-rise flex-col divide-y divide-navy/15 overflow-hidden rounded-xl border border-navy/15 bg-white shadow-[0_12px_24px_-16px_rgba(11,31,59,0.35)] [animation-delay:660ms] sm:flex-row sm:divide-x sm:divide-y-0"
          >
            {ROUTES.map((route, i) => (
              <RouteCell
                key={route.href}
                route={route}
                index={i}
                onActive={pointAt}
                current={SLIDES[slide].route === i}
                turn={turn}
                holdMs={turning ? holdFor(slide) : 0}
              />
            ))}
          </nav>
        </motion.div>

        {/* The compass as an instrument on a field of contour lines: its three bearings are the three ways in */}
        <motion.div
          aria-hidden="true"
          style={{ y: dialY }}
          className="pointer-events-none absolute right-[-35%] top-[8%] w-[120vw] max-w-[620px] opacity-40 sm:right-[-20%] sm:opacity-50 xl:relative xl:right-auto xl:top-auto xl:w-[min(88%,64svh)] xl:justify-self-center xl:opacity-100"
        >
          <motion.svg
            viewBox="-470 -470 940 940"
            className="absolute left-1/2 top-1/2 h-[170%] w-[170%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
            fill="none"
            style={{ scale: contourScale }}
          >
            {CONTOURS.map((d, k) => (
              <Contour key={k} d={d} k={k} px={px} py={py} />
            ))}
          </motion.svg>

          <motion.div style={{ rotate: dialRotate }} className="relative">
            <HeroCompass bearing={bearing} className="relative w-full animate-fade text-navy [animation-delay:200ms]" />
            {ROUTES.map((route, i) => {
              const rad = ((route.bearing - 90) * Math.PI) / 180;
              return (
                // The cards above are the accessible links; these repeat them for the pointer, so they stay out of the tab order.
                <Link
                  key={route.href}
                  href={route.href}
                  tabIndex={-1}
                  onMouseEnter={() => pointAt(i)}
                  onMouseLeave={() => pointAt(null)}
                  className={`pointer-events-auto absolute hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] transition-colors duration-300 xl:block ${
                    shown === i
                      ? 'border-brand/40 bg-warm-white text-brand'
                      : 'border-transparent text-navy/70 hover:border-navy/15'
                  }`}
                  style={{ left: `${50 + 55 * Math.cos(rad)}%`, top: `${50 + 55 * Math.sin(rad)}%` }}
                >
                  {route.label.replace('Venture ', '')}
                </Link>
              );
            })}
          </motion.div>

          {/* Caption under the dial: the one-liner of the route the needle points at */}
          <p className="absolute -bottom-6 left-1/2 hidden w-[120%] -translate-x-1/2 animate-fade text-center text-sm [animation-delay:1200ms] xl:block">
            <span key={shown ?? 'rest'} className="inline-block animate-fade">
              {shown !== null && (
                <>
                  <span className="font-semibold text-brand">{ROUTES[shown].label}</span>
                  <span className="text-navy/70"> · {ROUTES[shown].line}</span>
                </>
              )}
            </span>
          </p>
        </motion.div>
      </div>

      {/* The one call to action, and the companies the operators come from. Discovery carries its choice down into
          the enquiry form. */}
      <div className="relative z-10 border-t border-navy/10 bg-warm-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-y-3 px-6 py-[clamp(8px,2svh,20px)] lg:flex-row lg:items-center lg:justify-between lg:gap-x-10">
          <div className="flex animate-rise flex-wrap items-center gap-x-6 gap-y-2 [animation-delay:900ms]">
            <Magnetic>
              <a
                href="#get-started"
                onClick={(event) => {
                  if (!onDiscovery) return;
                  event.preventDefault();
                  onDiscovery();
                }}
                className="press group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-navy transition duration-300 hover:bg-navy hover:text-warm-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Start your Discovery
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href={operatorsHref}
              className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-navy/70 underline decoration-navy/20 underline-offset-4 transition-colors duration-300 hover:text-navy hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Meet the operators
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          {/* Where the operators come from: each name settles in after the last */}
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm lg:justify-end">
            <span className="animate-fade text-[11px] font-medium uppercase tracking-[0.22em] text-navy/50 [animation-delay:1000ms]">Former CXOs from</span>
            {FROM.map((name, i) => (
              <span key={name} className="inline-flex animate-rise items-baseline gap-3 font-display text-[15px] font-medium tracking-tight text-navy/75" style={{ animationDelay: `${1060 + i * 60}ms` }}>
                {i > 0 && <span aria-hidden="true" className="size-1 self-center rounded-full bg-brand/60" />}
                {name}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
    </>
  );
}
