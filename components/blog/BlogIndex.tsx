'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGroup, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/home/SectionHeader';
import { Avatar, InsightBrowser, type Insight } from '@/components/home/OperatorInsights';
import { ClosingEnquiry, META, PageHero } from '@/components/inner/InnerSections';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { Reveal } from '@/components/motion/Reveal';
import { SETTLE } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The blog: the opening with the latest article beside it, then every article in Home's list and reading panel,
// narrowed by category, and the closing enquiry.

const ALL = 'All';

// The newest article as a white sheet on the hero's paper, the way the reading panel shows one.
function Latest({ post }: { post: Insight }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="press group flex animate-fade flex-col rounded-2xl border border-navy/[0.08] bg-white p-6 transition duration-300 [animation-delay:200ms] hover:border-navy/20 hover:shadow-[0_22px_44px_-30px_rgba(11,31,59,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-8"
    >
      <p className={cn(META, 'mb-4 border-l-2 border-brand pl-3 text-navy/70')}>
        Latest · {post.category}
      </p>
      <p className="text-balance font-display text-2xl font-medium leading-tight tracking-tight transition-colors duration-300 group-hover:text-brand">
        {post.title}
      </p>
      <p className="mt-4 line-clamp-4 text-pretty text-base font-light leading-relaxed text-grey">{post.excerpt}</p>
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <span className="flex items-center gap-3">
          <Avatar name={post.author} image={post.authorImage} size={40} />
          <span>
            <span className="block text-sm font-semibold">{post.author}</span>
            <span className="block text-xs text-grey tabular-nums">
              {post.date} · {post.minutes} min read
            </span>
          </span>
        </span>
        <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-navy/40 transition duration-300 group-hover:translate-x-1 group-hover:text-brand" />
      </div>
    </Link>
  );
}

export function BlogIndex({ posts }: { posts: Insight[] }) {
  const [category, setCategory] = useState(ALL);

  // Categories by how many articles each holds, most first.
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((post) => counts.set(post.category, (counts.get(post.category) ?? 0) + 1));
    return [[ALL, posts.length] as const, ...[...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))];
  }, [posts]);
  const shown = category === ALL ? posts : posts.filter((post) => post.category === category);

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <PageHero
        label="Blog"
        eyebrow="Blog"
        headline={[{ text: 'Insights & ' }, { text: 'Perspectives', className: 'text-brand' }]}
        body="Venture building, SME growth, and the Indian startup ecosystem. From operators who've been in the trenches."
        primary={{ label: 'Browse the articles', href: '#articles' }}
        visual={posts[0] ? <Latest post={posts[0]} /> : <div />}
      />

      <section id="articles" aria-label="Articles" className="relative scroll-mt-16 overflow-clip bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
        <NavyBackdrop />
        <div className="relative mx-auto w-full max-w-6xl">
          <SectionHeader eyebrow="Insights" parts={[{ text: 'Operator-tested ' }, { text: 'insights.', className: 'text-brand' }]}>
            <p className="text-pretty text-base font-light leading-relaxed text-warm-white/60">Written by founders and operators who have been in the trenches.</p>
          </SectionHeader>

          {posts.length === 0 ? (
            <p className="text-warm-white/60">No posts yet. Check back soon.</p>
          ) : (
            <>
              {/* The categories; the orange marker slides to the one picked */}
              <Reveal>
                <LayoutGroup id="blog-filter">
                  {/* One swipeable row on phones, so the articles stay near the top */}
                  <ul
                    aria-label="Filter by category"
                    className="mb-8 flex gap-2 [scrollbar-width:none] max-sm:-mx-6 max-sm:overflow-x-auto max-sm:px-6 max-sm:pb-1 sm:flex-wrap"
                  >
                    {categories.map(([name, count]) => {
                      const on = name === category;
                      return (
                        <li key={name} className="shrink-0">
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => setCategory(name)}
                            className={cn(
                              'press relative inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                              on ? 'border-brand text-navy' : 'border-white/15 text-warm-white/80 hover:border-white/40 hover:text-warm-white',
                            )}
                          >
                            {on && <motion.span aria-hidden="true" layoutId="blog-filter-marker" transition={SETTLE} className="absolute inset-0 z-0 rounded-full bg-brand" />}
                            <span className="relative z-10">{name}</span>
                            <span className={cn('relative z-10 tabular-nums', on ? 'text-navy/70' : 'text-warm-white/50')}>{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </LayoutGroup>
              </Reveal>
              <Reveal>
                <InsightBrowser key={category} insights={shown} marker="blog-marker" />
              </Reveal>
            </>
          )}
        </div>
      </section>

      <ClosingEnquiry
        eyebrow="Get in Touch"
        heading={[{ text: 'Ready to work with ' }, { text: 'Maxinor?', className: 'text-brand' }]}
        body="Whether you're a founder, investor, or operator, we'd love to hear from you."
        bordered={false}
      />
    </div>
  );
}
