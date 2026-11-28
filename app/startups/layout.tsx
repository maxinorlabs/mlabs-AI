import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'For Startups: Seed to Series A',
  description: "Embedded operators, milestone-linked capital and Series A readiness for founders from pre-product to Series A.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
