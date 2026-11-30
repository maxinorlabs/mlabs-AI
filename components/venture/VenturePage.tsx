'use client';

import { useState, type ReactNode } from 'react';
import { SectionRail, type RailStop } from '@/components/home/SectionRail';
import { CapabilityTiles, ClosingEnquiry, CourseLine, Faq, PageHero, PainGrid, PlanStack } from '@/components/inner/InnerSections';
import { RouteCompass } from '@/components/page/Paper';
import { CapitalStages } from './CapitalStages';
import { VENTURE_PAGES, type VenturePageData } from './venturePages';

// One route page (Venture Build, Scale or Invest), built from the approved Home sections: the opening with the
// compass pointing at this route, the navy grid of problems, the route's capabilities as Home's flip-book tiles, how the
// work runs, the questions and the closing enquiry. Each page's words live in venturePages.ts.

/* ------------------------------------------------------------------ the page */

// `afterProblem` slots a section in after the problems, for trying options on a lab page.
export function VenturePage({ id, afterProblem }: { id: string; afterProblem?: ReactNode }) {
  const page = VENTURE_PAGES[id];
  const { hero, process } = page;
  // A plan picked on its card is carried into the enquiry.
  const [interest, setInterest] = useState(page.name);
  const processId = process.kind === 'course' ? 'the-process' : 'engagement-models';

  const rail: RailStop[] = [
    { id: 'top', label: page.name },
    { id: 'the-problem', label: page.pains.eyebrow, dark: true },
    ...(page.stages ? [{ id: 'capital-follows', label: page.stages.eyebrow }] : []),
    { id: 'what-we-cover', label: page.engines.eyebrow },
    { id: processId, label: process.eyebrow, dark: true },
    { id: 'questions', label: 'Common questions' },
    { id: 'get-started', label: 'Get started' },
  ];

  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <SectionRail stops={rail} />
      <div id="top">
        <PageHero
          label={page.name}
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          body={hero.body}
          chips={hero.chips}
          primary={{ label: hero.primary, href: '#get-started' }}
          secondary={hero.secondary}
          visual={
            // Room either side for the route labels, which sit just outside the compass ring
            <div className="flex animate-fade justify-center px-[12%] pt-8 [animation-delay:200ms] lg:pt-0">
              <RouteCompass here={page.route} className="w-full max-w-sm lg:max-w-[min(100%,52svh,26rem)]" />
            </div>
          }
        />
      </div>
      <div id="the-problem" className="scroll-mt-16">
        <PainGrid {...page.pains} />
      </div>
      {page.stages && (
        <div id="capital-follows" className="scroll-mt-16">
          <CapitalStages {...page.stages} />
        </div>
      )}
      {afterProblem}
      <div id="what-we-cover" className="scroll-mt-16">
        <CapabilityTiles {...page.engines} />
      </div>
      <div id={processId} className="scroll-mt-16">
        {process.kind === 'course' ? <CourseLine {...process} /> : <PlanStack {...process} onPick={setInterest} />}
      </div>
      <div id="questions" className="scroll-mt-16">
        <Faq {...page.faq} name={`faq-${page.route}`} />
      </div>
      <ClosingEnquiry {...page.close} interest={interest} />
    </div>
  );
}
