import type { Insight } from '@/components/home/OperatorInsights';
import { authorProfiles } from '@/lib/authors';
import { formatDate, getPost, type PostMeta } from '@/lib/blog';
import { PARTNER_FACES } from '@/lib/partners';

// A post as the insights list shows it: its reading time, and its author's portrait and role where we have them.
// Runs on the server, so the blog's full text never ships to the browser.
export function toInsight(post: PostMeta): Insight {
  const words = getPost(post.slug).content.split(/\s+/).filter(Boolean).length;
  const face = PARTNER_FACES.find((f) => f.name === post.author);
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: formatDate(post.date),
    minutes: Math.max(1, Math.round(words / 220)),
    author: post.author,
    authorRole: face?.role ?? authorProfiles[post.author]?.role,
    authorImage: face?.image,
  };
}
