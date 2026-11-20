'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import type { TocItem } from '@/lib/blog';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The article's headings, held beside it on wide screens. The orange marker slides to the heading being read.
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>('');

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
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside className="sticky top-24 hidden w-56 shrink-0 self-start xl:block">
      <div className="max-h-[calc(100svh-8rem)] overflow-y-auto" data-lenis-prevent>
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-navy/60">On this page</p>
        <motion.nav layoutRoot className="flex flex-col border-l border-navy/10">
          {items.map((item) => (
            <a
              key={item.id}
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
