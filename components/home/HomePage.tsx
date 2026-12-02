'use client';

import { useState } from 'react';
import { HomeHero } from './HomeHero';
import { OperatorProof } from './OperatorProof';
import { HomeBento } from './HomeBento';
import { SectorStories } from './SectorStories';
import { VelocityMarquee } from './VelocityMarquee';
import { HomeEngagements } from './HomeEngagements';
import { OperatorInsights, type Insight } from './OperatorInsights';
import { HomeContact } from './HomeContact';
import { SectionRail, type RailStop } from './SectionRail';
import type { EngagementId } from '@/lib/engagements';
import { scrollToElement } from '@/lib/smooth-scroll';

// The stops on the section rail, in page order. `dark` marks the navy sections.
const RAIL: RailStop[] = [
  { id: 'top', label: 'Home' },
  { id: 'track-record', label: 'Track record', dark: true },
  { id: 't-shape', label: 'Capabilities' },
  { id: 'sectors', label: 'Sectors', dark: true },
  { id: 'entry-points', label: 'Entry points' },
  { id: 'insights', label: 'Insights', dark: true },
  { id: 'get-started', label: 'Get in touch' },
];

// The sector row from the Website Content Refresh draft, word for word, in the scrolling tape under the sector reel.
const MARQUEE = [
  'Healthcare',
  'D2C & Consumer Brands',
  'BFSI',
  'Media & Gaming',
  'Education',
  'Retail & Fashion',
  'FMCG, Food & Beverages',
  'B2B Commerce',
  'Consumer Internet',
  'Enterprise SaaS',
  'Tech-enabled Services',
  'Public Sector & Social Impact',
  'Logistics & Supply Chain',
  'Travel & Hospitality',
  'LegalTech & RegTech',
];

export function HomePage({ insights }: { insights: Insight[] }) {
  // The engagement a visitor picks under "Where are you today?" travels down into the enquiry form.
  const [engagement, setEngagement] = useState<EngagementId | null>(null);

  return (
    <main className="pt-16 font-sans">
      <SectionRail stops={RAIL} />
      <div id="top">
        <HomeHero
          onDiscovery={() => {
            setEngagement('discovery');
            const target = document.getElementById('get-started');
            if (target) scrollToElement(target);
          }}
        />
      </div>
      <div id="track-record" className="scroll-mt-16">
        <OperatorProof />
      </div>
      <div id="t-shape" className="scroll-mt-16">
        <HomeBento />
      </div>
      {/* The sectors as photo stories that open up */}
      <div id="sectors" className="scroll-mt-16">
        <SectorStories />
      </div>
      <VelocityMarquee items={MARQUEE} label="sectors" />
      <HomeEngagements selected={engagement} onSelect={setEngagement} />
      <div id="insights" className="scroll-mt-16">
        <OperatorInsights insights={insights} />
      </div>
      <HomeContact engagement={engagement} />
    </main>
  );
}
