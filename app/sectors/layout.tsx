import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sectors We Build In: 15 Industries',
  description: "HealthTech, D2C, FinTech, Media, Retail, FMCG, B2B commerce, SaaS and more, each led by a partner who has built inside the industry.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
