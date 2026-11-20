import type { Metadata } from 'next';
import { AudiencePage } from '@/components/audience/AudiencePage';
import { AUDIENCE_PAGES } from '@/components/audience/audiencePages';

export const metadata: Metadata = {
  title: 'Global Capability Centre | Build Your India Tech Hub',
  description: 'Set up and operate your Global Capability Centre in India. End-to-end GCC setup, talent acquisition, infrastructure, and ongoing management by experienced operators.',
};

// The page's questions, as structured data for search.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: AUDIENCE_PAGES['capability-centre'].faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function CapabilityCentrePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AudiencePage id="capability-centre" />
    </>
  );
}
