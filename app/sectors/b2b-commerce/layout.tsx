import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'B2B Commerce: MSME Marketplaces & B2B Platforms',
  description: 'MSMEs have signed up. Getting them to transact every week is the hard part. Operator-led support in MSME Marketplaces & B2B Platforms, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
