import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel & Hospitality: Hotels, Travel & Aviation Tech',
  description: 'Bookings come in. Repeat guests and consistent service do not. Operator-led support in Hotels, Travel & Aviation Tech, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
