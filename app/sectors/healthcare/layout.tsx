import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HealthTech Growth Advisory in India',
  description: 'Maxinor helps Indian HealthTech companies win hospital procurement, drive clinician adoption, build clinical evidence and scale from pilot to product.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
