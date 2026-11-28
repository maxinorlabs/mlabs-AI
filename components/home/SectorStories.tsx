'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type AnimationPlaybackControls,
} from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Plus, X } from 'lucide-react';
import { SectionHeader } from '@/components/home/SectionHeader';
import type { TextPart } from '@/components/motion/RevealText';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { SECTOR_PHOTOS, sectors, type Sector } from '@/lib/sectors';
import { DURATION, EASE_OUT, GLIDE, SPRING, STAGGER } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The open story: the card's photo grows into a panel with the sector's hook, what we fix, the proof and who leads it.
function SectorPanel({ sector, onClose }: { sector: Sector; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = SECTOR_PHOTOS[sector.id];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        layoutId={`sector-${sector.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${sector.name}: ${sector.sector}`}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-warm-white text-navy shadow-2xl sm:rounded-3xl md:flex-row"
      >
        <motion.div layoutId={`sector-photo-${sector.id}`} className="relative h-48 shrink-0 md:h-auto md:w-[42%]">
          <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 text-warm-white">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-white/70">{sector.sector}</p>
            <p className="text-3xl font-display font-medium">{sector.name}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: STAGGER * 2, duration: DURATION.base, ease: EASE_OUT }}
          className="overflow-y-auto p-6 md:p-8"
        >
          <p className="mb-6 pr-10 text-xl font-display font-medium leading-snug">{sector.problem}</p>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-navy/50">What we fix</p>
          <ul className="mb-6 border-t border-navy/10">
            {sector.capabilities.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-navy/[0.06] py-2.5 text-sm text-navy/80">
                <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          {sector.proof && (
            <>
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-navy/50">Proof</p>
              <p className="mb-6 border-l-2 border-brand pl-4 text-pretty text-sm leading-relaxed text-navy/80">{sector.proof}</p>
            </>
          )}
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-navy/50">Led by</p>
          <ul className="mb-6 space-y-1.5">
            {sector.leads.map((lead) => (
              <li key={lead.name} className="text-pretty text-sm leading-snug text-grey">
                <span className="font-semibold text-navy">{lead.name}</span>
                {lead.note && <> · {lead.note}</>}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-navy/10 pt-5">
            <Link
              href={sector.standaloneUrl ?? `/contact?sector=${sector.id}`}
              className="press group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-navy transition duration-300 hover:bg-brand/90"
            >
              {sector.standaloneUrl ? `Explore ${sector.name}` : "Start the conversation"}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="press absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-warm-white/90 text-navy shadow transition duration-300 hover:rotate-90 hover:bg-white focus-visible:outline-2 focus-visible:outline-brand"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}

// Home's header for the reel. The Sectors page passes its own.
const HOME_HEADING: TextPart[] = [{ text: "We don't just know your industry. " }, { text: "We've built inside it.", className: 'text-brand' }];

// How fast the reel drifts on its own, in pixels a second. Scrolling adds to it, as on the band of terms below.
const DRIFT_SPEED = 36;
// After the visitor moves the reel themselves (arrows, drag or swipe), it waits this long before drifting again.
const MANUAL_REST_MS = 3500;

/**
 * The sectors as a reel of tall photo cards drifting sideways in an endless loop, like the band of terms below it.
 * Scrolling pushes it faster, and scrolling back up reverses it. The page is never held: the reel moves alongside
 * the scroll instead of taking it over. Pointing at a card stops the reel, brings that card into focus, dims the rest
 * and shows a small "Open story" tag; opening one grows it into the sector's story. It also stops off screen, while
 * a story is open, and with its pause button. For reduced motion the reel is still, and a sideways swipe.
 */
export function SectorStories({
  eyebrow = 'Inside each sector',
  heading = HOME_HEADING,
  intro = 'Open a sector to see the problems founders bring us and how we work on them.',
  open: openId,
  onOpenChange,
}: {
  eyebrow?: string;
  heading?: TextPart[];
  intro?: string;
  /** The open story, when the page controls it (the Sectors index opens the new verticals' stories). */
  open?: string | null;
  onOpenChange?: (id: string | null) => void;
} = {}) {
  // The card pointed at or focused, as "copy-index": the reel holds two copies of the cards so it can loop.
  const [focused, setFocused] = useState<string | null>(null);
  // The card the story grows from: the last one pointed at, focused or tapped.
  const [origin, setOrigin] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [ownOpen, setOwnOpen] = useState<string | null>(null);
  const controlled = onOpenChange !== undefined;
  const open = sectors.find((sector) => sector.id === (controlled ? openId : ownOpen)) ?? null;
  const setOpen = (sector: Sector | null) => (controlled ? onOpenChange(sector?.id ?? null) : setOwnOpen(sector?.id ?? null));
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef);

  // One copy's width, measured, so the loop wraps exactly where the second copy lines up with the first.
  const copyWidth = useRef(0);
  useLayoutEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    const measure = () => {
      copyWidth.current = copy.offsetWidth;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  // The drift, answering the page's scroll speed and direction.
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-1000, 0, 1000], [-3, 0, 3], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(baseX, (v) => (copyWidth.current ? wrap(-copyWidth.current, 0, v) : 0));
  const held = focused !== null || open !== null || paused;

  // The visitor moving the reel themselves: the arrows glide it one card, and dragging or swiping moves it directly.
  // Either way the drift rests for a moment afterwards, so the card they moved to can be read.
  // `rest` asks the animation loop to start the pause on its next frame; `until` is that frame's clock plus the pause.
  const manual = useRef({ rest: false, until: 0 });
  const restAfterManual = () => {
    manual.current.rest = true;
  };
  const dragging = useRef(false);
  // Set by a drag, so letting go over a card doesn't also open its story. Cleared when the next press starts.
  const dragged = useRef(false);
  const gliding = useRef<AnimationPlaybackControls | null>(null);
  const step = (dir: 1 | -1) => {
    const first = copyRef.current?.firstElementChild as HTMLElement | null;
    const gap = copyRef.current ? parseFloat(getComputedStyle(copyRef.current).columnGap) || 0 : 0;
    const distance = (first?.offsetWidth ?? 320) + gap;
    gliding.current?.stop();
    gliding.current = animate(baseX, baseX.get() - dir * distance, {
      ...GLIDE,
      onComplete: () => {
        gliding.current = null;
        restAfterManual();
      },
    });
  };

  useAnimationFrame((time, delta) => {
    if (manual.current.rest) {
      manual.current = { rest: false, until: time + MANUAL_REST_MS };
    }
    if (!inView || reduceMotion || held || !copyWidth.current) return;
    if (dragging.current || gliding.current || time < manual.current.until) return;
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    baseX.set(baseX.get() - direction.current * DRIFT_SPEED * (delta / 1000) * (1 + Math.abs(factor)));
  });

  // The pointer tag, placed in screen coordinates.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tagX = useSpring(pointerX, SPRING);
  const tagY = useSpring(pointerY, SPRING);
  const placeTag = (event: { clientX: number; clientY: number }) => {
    pointerX.set(event.clientX + 16);
    pointerY.set(event.clientY + 16);
  };

  const card = (sector: Sector, i: number, copy: number) => {
    const key = `${copy}-${i}`;
    const photo = SECTOR_PHOTOS[sector.id];
    const dimmed = focused !== null && focused !== key;
    const pick = () => {
      setFocused(key);
      setOrigin(key);
    };
    return (
      <motion.button
        key={key}
        // Only the card the story grows from carries the shared id, so the two copies never compete for it.
        layoutId={origin === key ? `sector-${sector.id}` : undefined}
        type="button"
        onClick={(event) => {
          // A keyboard press (detail 0) always opens; a pointer release after a drag does not.
          if (dragged.current && event.detail !== 0) return;
          setOrigin(key);
          setOpen(sector);
        }}
        onPointerDown={() => {
          dragged.current = false;
          setOrigin(key);
        }}
        onMouseEnter={(event) => {
          placeTag(event);
          pick();
        }}
        onFocus={pick}
        onBlur={() => setFocused(null)}
        // The second copy only completes the loop; keyboards and screen readers get the first.
        tabIndex={copy ? -1 : undefined}
        aria-hidden={copy ? true : undefined}
        aria-label={copy ? undefined : `Open the ${sector.name} story`}
        className={cn(
          'press group relative aspect-[3/4] w-[68vw] shrink-0 overflow-hidden rounded-2xl text-left transition-[opacity,scale] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:w-[42vw] md:h-[min(52svh,460px)] md:w-auto',
          dimmed && 'opacity-50 md:scale-[0.97]',
        )}
      >
        <motion.div layoutId={origin === key ? `sector-photo-${sector.id}` : undefined} className="absolute inset-0 overflow-hidden">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(min-width: 768px) 360px, 70vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ objectPosition: photo.position }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/0" />
        {/* Deepens as the caption rises, so it stays readable over the middle of the photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/60 to-navy/0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          {/* The caption rises to show the sector's problem. It moves as one block, so no text reflows. */}
          <div className="transition-transform duration-300 ease-out md:translate-y-22 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-warm-white/60">{sector.sector}</p>
            <p className="text-2xl font-display font-medium text-warm-white md:text-3xl">{sector.name}</p>
            <p className="mt-2 hidden h-20 text-sm font-light leading-snug text-warm-white/75 opacity-0 md:line-clamp-4 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
              {sector.problem}
            </p>
          </div>
        </div>
        <span className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full border border-white/30 bg-navy/60 text-warm-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand md:hidden">
          <Plus className="h-4 w-4" />
        </span>
      </motion.button>
    );
  };

  return (
    <section ref={sectionRef} onPointerMove={placeTag} className="relative overflow-hidden bg-navy py-16 text-warm-white md:py-20">
      <NavyBackdrop />

      <div className="relative px-6 md:px-12">
        <SectionHeader eyebrow={eyebrow} parts={heading} className="mx-auto w-full max-w-6xl">
          <p className="text-pretty text-sm font-light leading-relaxed text-warm-white/60">{intro}</p>
        </SectionHeader>
      </div>

      <div className="relative">
        {/* The reel: two copies of the cards side by side, drifting together; reduced motion gets one, to swipe */}
        <div
          className="[mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none] motion-reduce:[scrollbar-width:none]"
          onMouseLeave={() => setFocused(null)}
        >
          <motion.div
            style={{ x }}
            // Drag with a mouse or swipe on a touch screen; vertical swipes still scroll the page.
            onPanStart={() => {
              dragging.current = true;
              dragged.current = true;
              gliding.current?.stop();
              gliding.current = null;
            }}
            onPan={(_, info) => !reduceMotion && baseX.set(baseX.get() + info.delta.x)}
            onPanEnd={() => {
              dragging.current = false;
              restAfterManual();
            }}
            className="flex w-max cursor-grab touch-pan-y gap-4 px-2 active:cursor-grabbing md:gap-5 motion-reduce:cursor-auto motion-reduce:px-6"
          >
            <div ref={copyRef} className="flex gap-4 pr-4 md:gap-5 md:pr-5">
              {sectors.map((sector, i) => card(sector, i, 0))}
            </div>
            <div className="flex gap-4 pr-4 motion-reduce:hidden md:gap-5 md:pr-5">{sectors.map((sector, i) => card(sector, i, 1))}</div>
          </motion.div>
        </div>

        {/* Moving content must be pausable (WCAG 2.2.2). Hidden by CSS for reduced motion, where nothing moves. */}
        <div className="mx-auto mt-6 flex w-full max-w-6xl items-center justify-end gap-2 px-6 motion-reduce:hidden md:px-12">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => step(dir)}
              aria-label={dir < 0 ? 'Previous sector' : 'Next sector'}
              className="press flex size-10 items-center justify-center rounded-full border border-white/20 text-warm-white/80 transition duration-300 hover:border-brand hover:bg-brand hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {dir < 0 ? <ChevronLeft aria-hidden="true" className="size-4" /> : <ChevronRight aria-hidden="true" className="size-4" />}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/15" />
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? 'Play the moving sectors reel' : 'Pause the moving sectors reel'}
            className="press flex size-10 items-center justify-center rounded-full border border-white/20 text-warm-white/70 transition duration-300 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
          </button>
        </div>
      </div>

      {/* The pointer tag over a card (mouse only) */}
      <motion.span
        aria-hidden="true"
        style={{ x: tagX, y: tagY }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: focused !== null && !open ? 1 : 0, scale: focused !== null && !open ? 1 : 0.6 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white shadow-lg [@media(hover:hover)]:md:flex"
      >
        <Plus className="h-3.5 w-3.5" /> Open story
      </motion.span>

      <AnimatePresence>{open && <SectorPanel key={open.id} sector={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
