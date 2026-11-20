import type { ReactNode } from 'react';
import { CompassRing } from '@/components/Compass';
import type { TextPart } from '@/components/motion/RevealText';
import { TableOfContents } from '@/components/TableOfContents';
import { cn } from '@/lib/utils';

// The legal pages (Privacy, Terms): a short opening on the hero's paper, then the document set for reading, its
// numbered sections held in the contents beside it on wide screens. The words are the live pages'; only the type is new.

export type LegalSection = { title: string; body: ReactNode };

const DOTS = { backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.16) 1px, transparent 1.4px)' };
const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const TEXT = 'text-pretty text-base font-light leading-relaxed text-navy/80';
export const MAIL = 'font-medium text-brand underline decoration-brand/40 underline-offset-4 transition-colors duration-300 hover:decoration-brand';

// A list with the site's orange diamonds; `ordered` numbers the steps instead.
export function LegalList({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className="space-y-2.5">
      {items.map((item, i) => (
        <li key={item} className={cn(TEXT, 'flex items-start gap-3')}>
          {ordered ? (
            <span className="w-5 shrink-0 font-medium tabular-nums text-brand">{i + 1}.</span>
          ) : (
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-brand" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </List>
  );
}

// A numbered sub-section ("2.1 Personal Information").
export function LegalSub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-[17px] font-medium leading-tight tracking-tight text-navy">{title}</h3>
      {children}
    </div>
  );
}

// A white card for contact details.
export function LegalCard({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-navy/[0.08] bg-white p-6">
      {title && <h3 className="mb-3 font-display text-[17px] font-medium leading-tight tracking-tight text-navy">{title}</h3>}
      <div className={cn(TEXT, 'space-y-1')}>{children}</div>
    </div>
  );
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: TextPart[];
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  const numbered = sections.map((section, i) => ({ ...section, number: i + 1, id: anchor(section.title) }));

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <header className="relative overflow-clip bg-warm-white px-6 pt-12 pb-12 text-navy md:px-12 md:pt-16 md:pb-16">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 animate-fade" style={DOTS} />
        <CompassRing className="pointer-events-none absolute right-[-12%] top-1/2 hidden w-[min(44vw,560px)] -translate-y-1/2 text-navy opacity-20 lg:block" />
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-4 animate-rise text-[11px] font-bold uppercase tracking-[0.22em] text-brand">{updated}</p>
            <h1 className="animate-rise text-balance font-display text-4xl font-medium leading-[1.02] tracking-tight [animation-delay:120ms] md:text-6xl">
              {title.map((part) => (
                <span key={part.text} className={part.className}>
                  {part.text}
                </span>
              ))}
            </h1>
            <div className={cn(TEXT, 'mt-6 animate-rise text-grey [animation-delay:240ms] md:text-lg')}>{intro}</div>
          </div>
        </div>
      </header>

      <div className="border-t border-navy/10 bg-warm-white px-6 py-12 text-navy md:px-12 md:py-16">
        <div className="mx-auto flex w-full max-w-6xl gap-16">
          <div className="min-w-0 max-w-3xl flex-1">
            {numbered.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 border-b border-navy/10 py-10 first:pt-0 last:border-b-0">
                <h2 className="mb-5 flex gap-3 font-display text-2xl font-medium leading-tight tracking-tight">
                  <span className="tabular-nums text-brand">{section.number}.</span>
                  <span>{section.title}</span>
                </h2>
                <div className="space-y-6">{section.body}</div>
              </section>
            ))}
          </div>
          <TableOfContents items={numbered.map((section) => ({ id: section.id, text: `${section.number}. ${section.title}`, level: 2 as const }))} />
        </div>
      </div>
    </div>
  );
}
