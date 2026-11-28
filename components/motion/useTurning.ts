'use client';

import { useEffect, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * The Home hero's turning, for any set of items shown one at a time: it moves on to the next item every `holdMs`,
 * like the hero headline, so the section previews itself without the visitor doing anything. It pauses while the
 * pointer is over the section (`hold`), while the section is off screen, and for reduced motion. Picking an item
 * (pointing at, focusing or tapping it) shows it at once, and the turning carries on from there.
 *
 * `turn` counts every change, so a bar keyed on it restarts; `holdMs` comes back as 0 whenever nothing is turning,
 * so a bar knows to stand still.
 */
export function useTurning({
  count,
  holdMs,
  ref,
  firstHoldMs = holdMs,
}: {
  count: number;
  holdMs: number;
  /** The section, for knowing when it is on screen. */
  ref: RefObject<HTMLElement | null>;
  /** How long the first item holds, e.g. to let an entrance finish. */
  firstHoldMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const turning = !reduceMotion && inView && !held && count > 1;

  useEffect(() => {
    if (!turning) return;
    const id = window.setTimeout(
      () => {
        setIndex((i) => (i + 1) % count);
        setTurn((t) => t + 1);
      },
      turn === 0 ? firstHoldMs : holdMs,
    );
    return () => window.clearTimeout(id);
  }, [turning, index, turn, count, holdMs, firstHoldMs]);

  const pick = (i: number) => {
    if (i === index) return;
    setIndex(i);
    setTurn((t) => t + 1);
  };

  // Spread on the area the visitor reads: a mouse over it pauses the turning. Touch never pauses it this way, since a
  // tap picks an item, which restarts the hold anyway.
  const holdProps = {
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && setHeld(true),
    onPointerLeave: (event: React.PointerEvent) => event.pointerType === 'mouse' && setHeld(false),
  };

  return { index, turn, pick, holdProps, turning, holdMs: turning ? (turn === 0 ? firstHoldMs : holdMs) : 0 };
}
