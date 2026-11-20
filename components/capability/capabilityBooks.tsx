import { STEPS } from '@/components/home/capabilitySteps';
import { BookStage, ITEMS, type Scrub } from '@/components/home/HomeBento';
import { CAPABILITY_PAGES } from './capabilityPages';

// Every capability's flip book, keyed by its page: the Home tiles' books, plus the books of capabilities that are not
// on Home (Talent, Legal), from their own pages. Made once at load, so a tile never sees a new component type and
// remounts.
export const CAPABILITY_BOOKS: Record<string, (scrub: Scrub) => React.ReactElement> = Object.fromEntries(
  [...Object.entries(STEPS), ...Object.values(CAPABILITY_PAGES).flatMap((page) => (page.steps ? [[page.path, page.steps] as const] : []))].map(([path, cards]) => {
    const Book = (scrub: Scrub) => <BookStage {...scrub} cards={cards} />;
    return [path, Book];
  }),
);

// A capability's one line: its Home tile's, or its own page's for one that is not on Home.
export const capabilityTagline = (path: string) =>
  ITEMS.find((item) => item.href === path)?.tagline ?? Object.values(CAPABILITY_PAGES).find((page) => page.path === path)?.tagline ?? '';
