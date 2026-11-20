import type { Metadata } from 'next';
import { FaqPage } from '@/components/faq/FaqPage';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Everything founders usually ask before working with Maxinor.',
};

export default function Page() {
  return <FaqPage />;
}
