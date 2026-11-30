'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGroup, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Blocks, BookOpen, Bot, Compass, Landmark, Megaphone, TrendingUp, type LucideIcon } from 'lucide-react';
import { SectionHeader } from '@/components/home/SectionHeader';
import { Avatar, type Insight } from '@/components/home/OperatorInsights';
import { ClosingEnquiry, META, PageHero } from '@/components/inner/InnerSections';
import { Reveal } from '@/components/motion/Reveal';
import { SETTLE, STAGGER } from '@/lib/motion';
import { cn } from '@/lib/utils';

// The blog: the opening with the latest article beside it, then every article as a card in a grid (the live site's
// thumbnail format, which the client asked to keep on 24 Nov 2026), narrowed by topic, and the closing enquiry.
// Cards follow Home's capability tiles: a white card with a dotted well holding the article's visual, then its words.

/* ------------------------------------------------------------------ topics */

// The posts carry sixteen categories, several near-duplicates ("Venture Build" and "Venture Building"). The filter
// groups them into a few topics; each card still shows its own category.
type Topic = { name: string; icon: LucideIcon; categories: string[] };
const TOPICS: Topic[] = [
  { name: 'Scaling', icon: TrendingUp, categories: ['Venture Scale', 'SME Growth', 'Hiring & Team'] },
  { name: 'Venture building', icon: Blocks, categories: ['Venture Build', 'Venture Building', 'Venture Fundamentals'] },
  { name: 'Fundraising', icon: Landmark, categories: ['Series A & Fundraising', 'Fundraising & Growth'] },
  { name: 'AI', icon: Bot, categories: ['AI & Technology', 'AI Capability'] },
  { name: 'Marketing', icon: Megaphone, categories: ['SEO Strategy', 'Marketing Strategy'] },
  { name: 'Sectors & markets', icon: Compass, categories: ['D2C & Consumer Brands', 'D2C & Consumer', 'FinTech', 'Market Intel'] },
];
// A category not listed above still gets a home, so a new post never drops out of the filter.
const OTHER: Topic = { name: 'More', icon: BookOpen, categories: [] };
const topicOf = (category: string) => TOPICS.find((t) => t.categories.includes(category)) ?? OTHER;

const ALL = 'All';
// Cards shown at first, and added by each "Show more", so the page stays a browse rather than a scroll of 40 cards.
const PAGE = 9;

/* ------------------------------------------------------------------ the latest article */

// The newest article as a white sheet on the hero's paper.
function Latest({ post }: { post: Insight }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="press group flex animate-fade flex-col rounded-2xl border border-navy/[0.08] bg-white p-6 transition duration-300 [animation-delay:200ms] hover:border-navy/20 hover:shadow-[0_22px_44px_-30px_rgba(11,31,59,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-8"
    >
      <p className={cn(META, 'mb-4 border-l-2 border-brand pl-3 text-navy/70')}>Latest · {post.category}</p>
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

/* ------------------------------------------------------------------ an article card */

const PANEL_DOTS = { backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.14) 1px, transparent 1.3px)', backgroundSize: '14px 14px' };

// The well shows the article's topic as a small white sheet with its icon, and its length as a figure: what kind of
// read it is, at a glance. Pointing at the card lights the sheet orange, the one orange point on the card.
function ArticleCard({ post }: { post: Insight }) {
  const Icon = topicOf(post.category).icon;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="press group flex h-full flex-col rounded-2xl border border-navy/[0.08] bg-white p-1.5 transition-[border-color,box-shadow,scale] duration-300 hover:border-navy/20 hover:shadow-[0_22px_44px_-30px_rgba(11,31,59,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <div style={PANEL_DOTS} className="flex h-28 items-end justify-between rounded-xl bg-[#EFF1F3] p-4">
        <span className="flex size-12 items-center justify-center rounded-xl border border-navy/[0.08] bg-white text-navy shadow-[0_12px_24px_-16px_rgba(11,31,59,0.35)] transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
          <Icon aria-hidden="true" strokeWidth={1.75} className="size-6" />
        </span>
        <span className="text-right">
          <span className="block font-display text-3xl font-medium leading-none tracking-tight tabular-nums">{post.minutes}</span>
          <span className={cn(META, 'text-navy/55')}>min read</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <div className="flex items-start justify-between gap-3">
          <p className={cn(META, 'text-brand')}>{post.category}</p>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-navy/30 transition-[color,translate] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          />
        </div>
        <h3 className="mt-2 line-clamp-3 text-balance font-display text-[17px] font-medium leading-tight tracking-tight">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-pretty text-sm leading-snug text-grey/80">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-2.5 border-t border-navy/[0.06] pt-3">
          <Avatar name={post.author} image={post.authorImage} size={24} />
          <span className="min-w-0 truncate text-xs font-medium text-navy/70">{post.author}</span>
          <span className="ml-auto shrink-0 text-xs text-grey tabular-nums">{post.date}</span>
        </div>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ the page */

export function BlogIndex({ posts }: { posts: Insight[] }) {
  const [topic, setTopic] = useState(ALL);
  const [count, setCount] = useState(PAGE);

  // The topics that hold any articles, in the order above, each with its count.
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((post) => {
      const name = topicOf(post.category).name;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return [[ALL, posts.length] as const, ...[...TOPICS, OTHER].filter((t) => counts.has(t.name)).map((t) => [t.name, counts.get(t.name)!] as const)];
  }, [posts]);

  // Under "All" the newest article is already the big card in the opening, so the grid starts from the next one.
  const matching = topic === ALL ? posts.slice(1) : posts.filter((post) => topicOf(post.category).name === topic);
  const shown = matching.slice(0, count);
  const left = matching.length - shown.length;
  const pick = (name: string) => {
    setTopic(name);
    setCount(PAGE);
  };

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

      <section id="articles" aria-label="Articles" className="scroll-mt-16 border-t border-navy/10 bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeader eyebrow="Insights" parts={[{ text: 'Operator-tested ' }, { text: 'insights.', className: 'text-brand' }]}>
            <p className="text-pretty text-base font-light leading-relaxed text-grey">Written by founders and operators who have been in the trenches.</p>
          </SectionHeader>

          {posts.length === 0 ? (
            <p className="text-grey">No posts yet. Check back soon.</p>
          ) : (
            <>
              {/* The topics; the orange marker slides to the one picked */}
              <Reveal>
                <LayoutGroup id="blog-filter">
                  {/* One swipeable row on phones, so the articles stay near the top */}
                  <ul aria-label="Filter by topic" className="mb-8 flex gap-2 [scrollbar-width:none] max-sm:-mx-6 max-sm:overflow-x-auto max-sm:px-6 max-sm:pb-1 sm:flex-wrap">
                    {topics.map(([name, total]) => {
                      const on = name === topic;
                      return (
                        <li key={name} className="shrink-0">
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => pick(name)}
                            className={cn(
                              'press relative inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                              on ? 'border-brand text-navy' : 'border-navy/15 bg-white text-navy/75 hover:border-navy/40 hover:text-navy',
                            )}
                          >
                            {on && <motion.span aria-hidden="true" layoutId="blog-filter-marker" transition={SETTLE} className="absolute inset-0 z-10 rounded-full bg-brand" />}
                            <span className="relative z-10">{name}</span>
                            <span className={cn('relative z-10 tabular-nums', on ? 'text-navy/70' : 'text-navy/45')}>{total}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </LayoutGroup>
              </Reveal>

              <ul key={topic} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {shown.map((post, i) => (
                  <li key={post.slug}>
                    <Reveal delay={(i % PAGE) * STAGGER} className="h-full">
                      <ArticleCard post={post} />
                    </Reveal>
                  </li>
                ))}
              </ul>

              {left > 0 && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setCount((c) => c + PAGE)}
                    className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/15 bg-white px-6 py-2.5 text-sm font-semibold text-navy transition duration-300 hover:border-navy/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Show more articles
                    <span className="tabular-nums text-navy/50">{left}</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ClosingEnquiry
        eyebrow="Get in Touch"
        heading={[{ text: 'Ready to work with ' }, { text: 'Maxinor?', className: 'text-brand' }]}
        body="Whether you're a founder, investor, or operator, we'd love to hear from you."
      />
    </div>
  );
}
