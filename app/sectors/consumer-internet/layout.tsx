import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Consumer Internet: Quick Commerce, Travel & Consumer Apps',
  description: 'Downloads are up. Retention and customer experience are where you are losing. Operator-led support in Quick Commerce, Travel & Consumer Apps, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
