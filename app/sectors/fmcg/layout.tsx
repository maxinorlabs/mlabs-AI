import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FMCG, Food & Beverages: FMCG, Foods, Beverages & Alcobev',
  description: 'A good product is not a brand. Distribution and shelf share decide who wins. Operator-led support in FMCG, Foods, Beverages & Alcobev, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
