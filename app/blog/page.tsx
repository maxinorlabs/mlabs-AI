import { BlogIndex } from '@/components/blog/BlogIndex';
import { getAllPosts } from '@/lib/blog';
import { toInsight } from '@/lib/insights';
import { buildSiteUrl } from '@/lib/site';
import type { Metadata } from 'next';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Blog | Venture Building and Venture Insights',
  description: 'Operator-tested insights on venture building, SME growth, and the Indian startup ecosystem. Written by founders and operators who have been in the trenches.',
  keywords: ['venture studio', 'startup insights', 'SME growth India', 'venture building', 'Indian startup ecosystem'],
  alternates: { canonical: buildSiteUrl('/blog') },
  openGraph: {
    type: 'website',
    url: buildSiteUrl('/blog'),
    title: 'Blog | Venture Building and Venture Insights | Maxinor',
    description: 'Operator-tested insights on venture building, SME growth, and the Indian startup ecosystem.',
    siteName: 'Maxinor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Venture Building and Venture Insights | Maxinor',
    description: 'Operator-tested insights on venture building, SME growth, and the Indian startup ecosystem.',
  },
};

export default function BlogPage() {
  return <BlogIndex posts={getAllPosts().map(toInsight)} />;
}
