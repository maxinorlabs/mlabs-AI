import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tech-enabled Services: CX, BPO & Contact-Centre Businesses',
  description: 'Revenue scales with headcount. Margins do not. Operator-led support in CX, BPO & Contact-Centre Businesses, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
