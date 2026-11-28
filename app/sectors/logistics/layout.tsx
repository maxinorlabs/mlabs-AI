import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Logistics & Supply Chain: Logistics, Fulfilment & Distribution',
  description: 'Orders are growing faster than your warehouses, riders and distributors can handle. Operator-led support in Logistics, Fulfilment & Distribution, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
