'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { TocItem } from '@/lib/blog';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// An article with enough main headings lists only those: a long piece repeats the same subheadings under every one
// ("The benchmark", "The red flag"), which made the list several screens long. A short one keeps its subheadings.
const MIN_MAIN_HEADINGS = 4;

// The article's headings, held beside it on wide screens. The orange marker slides to the heading being read, and the
// list scrolls itself so that heading stays in view.
export function TableOfContents({ items: all }: { items: TocItem[] }) {
  const main = all.filter((item) => item.level === 2);
  const items = main.length >= MIN_MAIN_HEADINGS ? main : all;
  const [activeId, setActiveId] = useState<string>('');
  const list = useRef<HTMLDivElement>(null);

  // Bring the heading being read into view inside the list, without moving the page.
  useEffect(() => {
    const box = list.current;
    const link = box?.querySelector<HTMLElement>(`[data-toc="${CSS.escape(activeId)}"]`);
    if (!box || !link) return;
    // The list box is positioned, so a link's offset is already measured from it.
    const top = link.offsetTop;
    if (top < box.scrollTop + 40 || top + link.offsetHeight > box.scrollTop + box.clientHeight - 40) {
      box.scrollTo({ top: Math.max(0, top - box.clientHeight / 3), behavior: 'smooth' });
    }
  }, [activeId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
    // The list is derived from `all` on every render; observe again only when the article's headings change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all]);

  if (items.length === 0) return null;

  return (
    <aside className="sticky top-24 hidden w-56 shrink-0 self-start xl:block">
      <div ref={list} className="relative max-h-[calc(100svh-8rem)] overflow-y-auto [scrollbar-width:thin]" data-lenis-prevent>
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-navy/60">On this page</p>
        <motion.nav layoutRoot className="flex flex-col border-l border-navy/10">
          {items.map((item) => (
            <a
              key={item.id}
              data-toc={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={cn(
                'relative py-1.5 pl-4 text-sm leading-snug transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                item.level === 3 && 'pl-7',
                activeId === item.id ? 'font-medium text-navy' : 'text-navy/60 hover:text-brand',
              )}
            >
              {activeId === item.id && <motion.span aria-hidden="true" layoutId="toc-marker" transition={SETTLE} className="absolute -left-px inset-y-0 z-10 w-0.5 bg-brand" />}
              {item.text}
            </a>
          ))}
        </motion.nav>
      </div>
    </aside>
  );
}
