import { cn } from '@/lib/utils';

/**
 * The bar that fills while a turning item holds, as on the Home hero's route cards. Keyed on `turn`, so it starts
 * again on every change; with `holdMs` 0 (nothing turning) it shows full and still.
 */
export function HoldBar({ turn, holdMs, className, track = 'bg-brand/15' }: { turn: number; holdMs: number; className?: string; track?: string }) {
  return (
    <span aria-hidden="true" className={cn('absolute h-0.5', track, className)}>
      <span key={turn} className="block h-full origin-left bg-brand" style={holdMs ? { animation: `hero-hold ${holdMs}ms linear both` } : undefined} />
    </span>
  );
}
