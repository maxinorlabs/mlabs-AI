import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getPost, extractToc, formatDate, getRelatedPosts } from '@/lib/blog';
import { authorProfiles } from '@/lib/authors';
import { Avatar, InsightBrowser } from '@/components/home/OperatorInsights';
import { SectionHeader } from '@/components/home/SectionHeader';
import { ClosingEnquiry } from '@/components/inner/InnerSections';
import { NavyBackdrop } from '@/components/motion/NavyBackdrop';
import { TableOfContents } from '@/components/TableOfContents';
import { toInsight } from '@/lib/insights';
import { buildSiteUrl, SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPost(slug);
    const title = post.metaTitle ?? `${post.title} | Maxinor Blog`;
    const description = post.metaDescription ?? post.excerpt;
    const url = buildSiteUrl(`/blog/${post.slug}`);
    const coverImages = post.coverImage
      ? [{ url: buildSiteUrl(post.coverImage), width: 1200, height: 630, alt: post.title }]
      : undefined;

    return {
      title,
      description,
      keywords: post.keywords,
      alternates: { canonical: url },
      openGraph: {
        type: 'article',
        url,
        title,
        description,
        ...(coverImages && { images: coverImages }),
        publishedTime: post.date,
        modifiedTime: post.lastModified ?? post.date,
        authors: [post.author],
        tags: post.keywords,
        siteName: 'Maxinor',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        ...(coverImages && { images: [coverImages[0].url] }),
      },
    };
  } catch {
    return { title: 'Post Not Found — Maxinor Blog' };
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = getPost(slug);
  } catch {
    notFound();
  }

  const toc = extractToc(post.content);
  const insight = toInsight(post);
  const related = getRelatedPosts(slug, post.category).map(toInsight);
  const url = buildSiteUrl(`/blog/${post.slug}`);
  const image = post.coverImage
    ? buildSiteUrl(post.coverImage)
    : buildSiteUrl('/og-default.png');

  const authorProfile = authorProfiles[post.author];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    url,
    datePublished: post.date,
    dateModified: post.lastModified ?? post.date,
    author: {
      '@type': 'Person',
      name: post.author,
      url: authorProfile?.linkedin ?? SITE_URL,
      jobTitle: authorProfile?.role,
      knowsAbout: post.keywords?.slice(0, 5) ?? [],
      worksFor: { '@type': 'Organization', name: 'Maxinor', url: SITE_URL },
      sameAs: authorProfile?.linkedin ? [authorProfile.linkedin] : [],
    },
    publisher: {
      '@type': 'Organization',
      name: 'Maxinor',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: '/images/true-north-v1.webp',
      },
    },
    image,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: post.keywords?.join(', '),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* The root layout already provides <main>. */}
      <div className="pt-16 font-sans">
        {/* The header on the hero's paper */}
        <header className="relative overflow-clip bg-warm-white px-6 pt-10 pb-12 text-navy md:px-12 md:pt-14 md:pb-16">
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0 animate-fade"
            style={{ backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.16) 1px, transparent 1.4px)' }}
          />
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <Link
              href="/blog"
              className="group mb-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy/60 transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to Blog
            </Link>
            <div className="max-w-3xl">
              <p className="mb-4 flex animate-rise flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.22em] tabular-nums text-navy/60">
                <span className="text-brand">{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.lastModified && post.lastModified !== post.date && (
                  <span>
                    Updated <time dateTime={post.lastModified}>{formatDate(post.lastModified)}</time>
                  </span>
                )}
                <span>{insight.minutes} min read</span>
              </p>
              <h1 className="animate-rise text-balance font-display text-3xl font-medium leading-[1.05] tracking-tight [animation-delay:120ms] md:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 animate-rise text-pretty text-lg font-light leading-relaxed text-grey [animation-delay:240ms]">{post.excerpt}</p>
              <div className="mt-8 flex animate-rise items-center gap-3 border-t border-navy/10 pt-6 [animation-delay:320ms]">
                <Avatar name={post.author} image={insight.authorImage} size={44} />
                <span>
                  {authorProfile ? (
                    <a
                      href={authorProfile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-1 text-sm font-semibold underline decoration-navy/30 before:absolute before:-inset-x-1 before:-inset-y-2 underline-offset-4 transition-colors duration-300 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      By {post.author}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  ) : (
                    <span className="text-sm font-semibold">By {post.author}</span>
                  )}
                  {insight.authorRole && <span className="block text-xs text-grey">{insight.authorRole}</span>}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* The article, with its headings held beside it on wide screens */}
        <div className="border-t border-navy/10 bg-warm-white px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto flex w-full max-w-6xl gap-16">
            <article
              className="prose prose-lg min-w-0 max-w-3xl flex-1 overflow-x-hidden
                prose-headings:scroll-mt-24 prose-headings:font-display prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-navy
                prose-p:font-light prose-p:leading-relaxed prose-p:text-navy/80
                prose-a:text-brand prose-a:underline prose-a:decoration-brand/40 prose-a:underline-offset-4 hover:prose-a:decoration-brand
                prose-strong:font-semibold prose-strong:text-navy
                prose-li:font-light prose-li:text-navy/80
                prose-hr:border-navy/10
                prose-blockquote:border-l-brand prose-blockquote:font-normal prose-blockquote:text-navy/70
                prose-table:text-xs prose-table:md:text-sm
                prose-thead:border-b prose-thead:border-navy/20
                prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:font-semibold prose-th:text-navy
                prose-td:border-b prose-td:border-navy/10 prose-td:px-3 prose-td:py-2 prose-td:text-navy/80 prose-td:tabular-nums
                [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: post.htmlContent }}
            />
            <TableOfContents items={toc} />
          </div>
        </div>

        {/* More from the blog, in Home's list and reading panel */}
        {related.length > 0 && (
          <section aria-label="Related Reading" className="relative overflow-clip bg-navy px-6 py-16 text-warm-white md:px-12 md:py-20">
            <NavyBackdrop />
            <div className="relative mx-auto w-full max-w-6xl">
              <SectionHeader eyebrow="Related Reading" parts={[{ text: 'Operator-tested ' }, { text: 'insights.', className: 'text-brand' }]}>
                <p className="text-pretty text-base font-light leading-relaxed text-warm-white/60">Written by founders and operators who have been in the trenches.</p>
              </SectionHeader>
              <InsightBrowser insights={related} marker="related-marker" />
            </div>
          </section>
        )}

        <ClosingEnquiry
          eyebrow="Get in Touch"
          heading={[{ text: 'Ready to work with ' }, { text: 'Maxinor?', className: 'text-brand' }]}
          body="Whether you're a founder, investor, or operator, we'd love to hear from you."
          bordered={related.length === 0}
        />
      </div>
    </>
  );
}
