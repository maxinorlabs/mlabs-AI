import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LegalTech & RegTech: Legal, Compliance & Data-Privacy Tech',
  description: 'Every regulated startup needs compliance. Few products make it easy to buy. Operator-led support in Legal, Compliance & Data-Privacy Tech, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
