import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Public Sector & Social Impact: Government, Donor & CSR Programmes',
  description: 'Your solution works in a pilot. Scaling it through government and donors is a different game. Operator-led support in Government, Donor & CSR Programmes, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
