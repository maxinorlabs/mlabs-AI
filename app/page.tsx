import { HomePage } from '@/components/home/HomePage';
import type { Insight } from '@/components/home/OperatorInsights';
import { authorProfiles } from '@/lib/authors';
import { getAllPosts } from '@/lib/blog';
import { toInsight } from '@/lib/insights';

// The Home page itself is interactive (client-side); this server wrapper hands it the latest articles, so the
// blog's full text never ships to the browser.
export default function Page() {
  const insights: Insight[] = getAllPosts()
    .filter((post) => !authorProfiles[post.author]?.blogOnly)
    .slice(0, 4)
    .map(toInsight);

  return <HomePage insights={insights} />;
}
