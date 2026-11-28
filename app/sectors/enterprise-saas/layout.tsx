import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise SaaS: B2B SaaS & SMB Tech',
  description: 'Your product works. Selling it to enterprises and SMBs at scale does not, yet. Operator-led support in B2B SaaS & SMB Tech, from partners who have built inside the industry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
