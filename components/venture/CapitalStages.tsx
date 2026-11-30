'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { LayoutGroup, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { SectionHeader } from '@/components/home/SectionHeader';
import type { Heading } from '@/components/inner/InnerSections';
import { useScrub } from '@/components/motion/useScrub';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// Capital that follows execution, on Venture Invest. Three stages hold in place while the page scrolls: the one being
// read lights up, an orange marker slides beside it, and the drawing on the right tells the same story. The operator
// goes into the venture before the term sheet and the diligence checks tick, capital rises at each milestone after it,
// and the line climbs. Borrowed from the pinned "how it works" stages on the Agora Labs reference (picked 29 Nov 2026).
// Phones and reduced motion get the finished drawing with nothing pinned.

export type Stage = { label: string; title: string; body: string };
export type CapitalStagesData = Heading & { intro: string; items: Stage[] };

const PANEL_DOTS = { backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.14) 1px, transparent 1.3px)', backgroundSize: '14px 14px' };
const META = 'text-[11px] font-medium uppercase tracking-[0.22em]';

// The drawing is made for three stages: before, at and after the term sheet.
const STAGE_COUNT = 3;

// How far stage `i` has played, 0 → 1, from the scroll through the pinned stretch.
const stageOf = (p: number, i: number) => Math.min(1, Math.max(0, p * STAGE_COUNT - i));
const mix = (from: number, to: number, k: number) => from + (to - from) * k;
const smooth = (k: number) => k * k * (3 - 2 * k);

/* ------------------------------------------------------------------ the stages */

function StageRow({ stage, i, p, flat, active }: { stage: Stage; i: number; p: MotionValue<number>; flat: boolean; active: boolean }) {
  // Blends by distance from the stage being read, so nothing switches at a boundary.
  const opacity = useTransform(p, (v) => Math.max(0.3, 1 - Math.abs(v * STAGE_COUNT - (i + 0.5)) * 0.7));
  return (
    <motion.li style={flat ? undefined : { opacity }} className="relative pl-6">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 rounded-full bg-navy/10" />
      {active && !flat && <motion.span layoutId="capital-stage" transition={SETTLE} className="absolute inset-y-0 left-0 z-10 w-0.5 rounded-full bg-brand" />}
      <p className={cn(META, 'text-brand')}>
        {String(i + 1).padStart(2, '0')} · {stage.label}
      </p>
      <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight">{stage.title}</h3>
      <p className="mt-2 max-w-md text-pretty text-sm leading-snug text-grey/80">{stage.body}</p>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ the drawing */

// In its own 360 × 240 units. The venture sits before the term sheet (the dashed line); three milestones follow it.
const SHEET_X = 132;
const VENTURE = { x: 20, y: 56, width: 96, height: 100 };
// The share of stage 1 the operator spends walking in, before the diligence checks start.
const WALK = 0.4;
const MILESTONES = [196, 256, 316];
const BASE_Y = 196;
const BARS = [34, 58, 86];
const LINE = 'M132 172 C 170 166, 190 150, 214 140 S 270 104, 300 82 S 336 58, 348 52';
// Labels sit over the drawing in HTML, placed in the drawing's own units, so they stay at text-xs on a phone too.
const DRAWING_LABELS = [
  { text: 'The venture', x: 26, y: 64, anchor: 'start' },
  { text: 'Term sheet', x: SHEET_X, y: BASE_Y + 16, anchor: 'middle' },
  { text: 'Milestones', x: MILESTONES[1], y: BASE_Y + 16, anchor: 'middle' },
] as const;

function Bar({ p, i }: { p: MotionValue<number>; i: number }) {
  const grow = useTransform(p, (v) => Math.min(1, Math.max(0, stageOf(v, 1) * 3 - i)));
  const shown = useTransform(grow, (g) => (g > 0 ? 1 : 0));
  const height = BARS[i];
  return (
    <motion.rect
      x={MILESTONES[i] - 11}
      y={BASE_Y - height}
      width={22}
      height={height}
      rx={4}
      className="fill-navy"
      style={{ scaleY: grow, originY: 1, opacity: shown, transformBox: 'fill-box' }}
    />
  );
}

function Tick({ p, i }: { p: MotionValue<number>; i: number }) {
  // The checks follow the operator in: they tick once the operator is inside, one after another.
  const on = useTransform(p, (v) => Math.min(1, Math.max(0, ((stageOf(v, 0) - WALK) / (1 - WALK)) * 3 - i)));
  const scale = useTransform(on, (k) => 0.6 + 0.4 * k);
  return (
    <motion.g style={{ opacity: on, scale, transformBox: 'fill-box', originX: '50%', originY: '50%' }}>
      <circle cx={40 + i * 28} cy={128} r={9} className="fill-navy" />
      <path d={`M${35 + i * 28} 128 l3.5 3.5 l6 -7`} className="stroke-warm-white" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  );
}

function StageDrawing({ p }: { p: MotionValue<number> }) {
  // The operator slides into the venture through its left edge. The venture's own outline clips it, so before stage 1
  // nothing of it shows, and on the way in it is never seen outside the venture.
  const clip = useId();
  const walk = useTransform(p, (v) => Math.min(1, stageOf(v, 0) / WALK));
  const opX = useTransform(walk, (k) => mix(VENTURE.x - 14, VENTURE.x + VENTURE.width / 2, smooth(k)));
  const climb = useTransform(p, (v) => stageOf(v, 2));
  // A round cap draws a dot even at zero length, so the line only shows once it starts.
  const drawn = useTransform(climb, (k) => (k > 0.005 ? 1 : 0));
  return (
    <div className="relative aspect-[3/2] w-full">
      <svg
        viewBox="0 0 360 240"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="An operator joins the venture before the term sheet, capital rises at each milestone after it, and the line climbs."
      >
        <defs>
          <clipPath id={clip}>
            <rect {...VENTURE} rx={10} />
          </clipPath>
        </defs>

        {/* the venture and the axis */}
        <line x1={16} x2={348} y1={BASE_Y} y2={BASE_Y} className="stroke-navy/20" strokeWidth={1.5} />
        <rect {...VENTURE} rx={10} className="fill-white stroke-navy/10" />
        {[0, 1, 2].map((i) => (
          <Tick key={i} p={p} i={i} />
        ))}
        <g clipPath={`url(#${clip})`}>
          <motion.g style={{ x: opX }}>
            <circle cx={0} cy={100} r={11} className="fill-navy" />
            <circle cx={0} cy={96} r={3.5} className="fill-warm-white" />
            <path d="M-6 106 q6 -7 12 0" className="stroke-warm-white" strokeWidth={2} fill="none" strokeLinecap="round" />
          </motion.g>
        </g>

        {/* the term sheet */}
        <line x1={SHEET_X} x2={SHEET_X} y1={36} y2={BASE_Y + 8} className="stroke-navy/30" strokeWidth={1.5} strokeDasharray="5 6" />

        {/* capital at each milestone */}
        {MILESTONES.map((x, i) => (
          <g key={x}>
            <Bar p={p} i={i} />
            <rect x={x - 4} y={BASE_Y - 4} width={8} height={8} rx={1.5} transform={`rotate(45 ${x} ${BASE_Y})`} className="fill-warm-white stroke-navy/40" strokeWidth={1.5} />
          </g>
        ))}

        {/* the line after it: a faint track at rest, drawn in orange as the last stage plays */}
        <path d={LINE} fill="none" className="stroke-navy/10" strokeWidth={3} strokeLinecap="round" />
        <motion.path d={LINE} fill="none" className="stroke-brand" strokeWidth={3} strokeLinecap="round" style={{ pathLength: climb, opacity: drawn }} />
      </svg>
      {DRAWING_LABELS.map((label) => (
        <span
          key={label.text}
          aria-hidden="true"
          className={cn('absolute whitespace-nowrap text-xs font-medium text-navy/60', label.anchor === 'middle' && '-translate-x-1/2')}
          style={{ left: `${(label.x / 360) * 100}%`, top: `${(label.y / 240) * 100}%` }}
        >
          {label.text}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ the section */

// Laptop widths pin the stages; narrower screens show them as a plain list. The server assumes a phone.
const WIDE = '(min-width: 1024px)';
const subscribeWide = (change: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
};
const readWide = () => window.matchMedia(WIDE).matches;

export function CapitalStages({ eyebrow, heading, intro, items }: CapitalStagesData) {
  const track = useRef<HTMLDivElement>(null);
  const progress = useScrub(track, ['start start', 'end end']);
  const reduceMotion = useReducedMotion();
  const wide = useSyncExternalStore(subscribeWide, readWide, () => false);
  const flat = !wide || !!reduceMotion;

  // The drawing's progress: the scroll through the pinned stretch, or finished when nothing is pinned.
  const p = useMotionValue(1);
  const flatNow = useRef(true);
  useMotionValueEvent(progress, 'change', (v) => {
    if (!flatNow.current) p.set(v);
  });
  useEffect(() => {
    flatNow.current = flat;
    p.set(flat ? 1 : progress.get());
  }, [flat, p, progress]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setActive(Math.min(STAGE_COUNT - 1, Math.floor(v * STAGE_COUNT))));

  return (
    <section aria-label={eyebrow} className="border-b border-navy/10 bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader eyebrow={eyebrow} parts={heading}>
          <p className="text-pretty text-base font-light leading-relaxed text-grey">{intro}</p>
        </SectionHeader>
        <div ref={track} className="relative lg:h-[260svh]">
          <div className="grid gap-8 lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center lg:gap-5">
            <LayoutGroup id="capital-stages">
              <ol className="space-y-7 lg:col-span-5">
                {items.slice(0, STAGE_COUNT).map((stage, i) => (
                  <StageRow key={stage.title} stage={stage} i={i} p={p} flat={flat} active={active === i} />
                ))}
              </ol>
            </LayoutGroup>
            <div className="rounded-2xl border border-navy/[0.08] bg-white p-1.5 lg:col-span-7">
              <div style={PANEL_DOTS} className="rounded-xl bg-[#EFF1F3] p-4 sm:p-6">
                <StageDrawing p={p} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
