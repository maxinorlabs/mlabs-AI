'use client';

import { ArrowRight } from 'lucide-react';
import { ClosingEnquiry, FaqList, Headline, PRIMARY } from '@/components/inner/InnerSections';
import { typesetAll } from '@/lib/typeset';
import { scrollToElement } from '@/lib/smooth-scroll';
import { cn } from '@/lib/utils';

// The FAQ page: the opening on the hero's paper, its heading held on the left while the questions run down the right,
// then the closing enquiry. The words are the live page's; only the questions' capitals are set in sentence case.

const ITEMS = typesetAll([
  {
    q: 'What is a venture studio as per us?',
    a: 'VCs write cheques. Accelerators move on after demo day. Incubators are not designed for scale. Maxinor runs the entire spectrum with you & stays accountable to outcomes.',
  },
  {
    q: 'What stage do you work with?',
    a: 'We work with founders from idea through to scale. For Venture Build, you need a validated white space or early prototype. For Venture Scale, you need product-market fit, revenue & positive cash flow.',
  },
  {
    q: 'Do I have to give up equity?',
    a: 'It depends on the engagement model. The Discovery Sprint is a fixed fee with no equity. The Partnership model is custom designed and would range from equity, retainer, revenue share or hybrid. The Fractional model is a retainer with no equity. We structure every deal to ensure incentives are real, not symbolic.',
  },
  {
    q: 'How long before we see results?',
    a: 'Most ventures see a clear diagnosis roadmap within 30 days. Measurable impact typically shows within 90 days of operator embedding.',
  },
  {
    q: 'Who are the operators at Maxinor?',
    a: 'Former founders and executives (with min 15+ years experience) who have built and scaled real businesses. Our team has operated at Paytm, Google, Zee, ITC, Accenture, World Bank, HealthKart, EcomXpress and more. Every operator has a functional track record in the area they lead.',
  },
  {
    q: 'Can Maxinor help with fundraising?',
    a: 'Yes, but not as a placement agent. We prepare you for fundraising by fixing the metrics, the narrative, and the data room that investors actually scrutinise. Founders who raise through us raise because they are genuinely ready, not because they have been coached to pitch.',
  },
  {
    q: 'The scale gap',
    a: '90% of Indian startups fail within 5 years. The problem is often not the idea itself or only capital, BUT the lack of consistent execution, operator depth, and scale discipline.',
  },
  {
    q: 'Operators over advisors',
    a: 'Studio startups reach Series A in 25 months versus 56 months traditionally. We bring embedded operators who build with you from inside the business, not consultants who leave after a deck.',
  },
  {
    q: 'Four engines, not one fix',
    a: 'Revenue, Operations, Talent, and AI & Data work together as one system, with each engine led by someone who has scaled before.',
  },
  {
    q: 'Milestone-first capital',
    a: 'We prove value through embedded execution before deploying capital. Our model puts real skin in the game long before a term sheet enters the conversation.',
  },
]);

const DOTS = { backgroundImage: 'radial-gradient(rgb(11 31 59 / 0.16) 1px, transparent 1.4px)' };

export function FaqPage() {
  return (
    // The root layout already provides <main>.
    <div className="pt-16 font-sans">
      <section aria-label="Frequently Asked Questions" className="relative overflow-clip bg-warm-white px-6 py-16 text-navy md:px-12 md:py-20">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 animate-fade" style={DOTS} />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-24">
            <p className="mb-4 animate-rise text-[11px] font-bold uppercase tracking-[0.22em] text-brand">Common Questions</p>
            <Headline parts={[{ text: 'Frequently Asked ' }, { text: 'Questions', className: 'text-brand' }]} />
            <p className="mt-5 max-w-md animate-rise text-pretty text-base font-light leading-relaxed text-grey [animation-delay:420ms]">
              Everything founders usually ask before working with Maxinor.
            </p>
            <a
              href="#get-started"
              onClick={(event) => {
                const target = document.getElementById('get-started');
                if (!target) return;
                event.preventDefault();
                scrollToElement(target);
              }}
              className={cn(PRIMARY, 'mt-8 animate-rise [animation-delay:520ms] max-sm:w-full max-sm:justify-center')}
            >
              Get in Touch
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
          <div className="rounded-2xl border border-navy/[0.08] bg-white px-2 py-2 sm:px-4">
            <FaqList items={ITEMS} name="faq-page" />
          </div>
        </div>
      </section>
      <ClosingEnquiry
        eyebrow="Get in Touch"
        heading={[{ text: 'Ready to work with ' }, { text: 'Maxinor?', className: 'text-brand' }]}
        body="Whether you're a founder, investor, or operator, we'd love to hear from you."
      />
    </div>
  );
}
