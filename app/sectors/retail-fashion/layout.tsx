import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Retail & Fashion: Fashion, Beauty & Lifestyle Retail',
  description: 'Your stores are growing. Margins, assortment and private labels are not keeping pace. Operator-led support in Fashion, Beauty & Lifestyle Retail, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
