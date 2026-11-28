import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Capabilities: Build, Scale, Invest',
  description: "Agentic AI, product, GTM, operations, talent, legal and capital, each led by a named operator accountable to your milestones.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
