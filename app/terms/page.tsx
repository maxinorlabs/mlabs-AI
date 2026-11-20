import type { Metadata } from 'next';
import { LegalCard, LegalList, LegalPage, LegalSub, MAIL, TEXT } from '@/components/legal/LegalPage';

const serviceDescriptions = [
  'Venture Sprint (30-day transformation programs)',
  'Partner (embedded execution services)',
  'Fractional CXO (fractional leadership services)',
];

const eligibilityRequirements = [
  'Business founders and entrepreneurs',
  'Companies with annual revenue of ₹2 Cr or more',
  'Organizations seeking operational scaling support',
  'Users who are 18 years or older and legally capable of entering contracts',
];

const paymentTerms = [
  'Payment is due within 15 days of the invoice date',
  'Late payments may incur a 2% monthly service charge',
  'All fees exclude applicable GST and taxes',
  'No refunds are available after service commencement except as legally required',
];

const intellectualPropertyTerms = [
  'Clients retain ownership of pre-existing intellectual property',
  'Maxinor retains rights to methodologies, frameworks, and proprietary processes',
  'Jointly developed work products will be specified in individual agreements',
  'Confidential information remains the property of the disclosing party',
];

const userResponsibilities = [
  'Provide accurate and complete information',
  'Respond promptly to reasonable requests for information',
  'Maintain confidentiality of proprietary methodologies',
  'Comply with all applicable laws and regulations',
  'Use services only for lawful business purposes',
];

const prohibitedUses = [
  'Violating applicable laws or regulations',
  'Transmitting harmful, threatening, or offensive content',
  'Attempting to gain unauthorized access to our systems',
  "Interfering with other users' use of services",
  'Engaging in fraudulent activities',
];

const privacyTerms = [
  'We collect and process personal data in accordance with our Privacy Policy',
  'Data processing complies with applicable Indian privacy laws',
  'Sensitive business information is protected under confidentiality provisions',
  'Users have rights regarding their personal data as described in the Privacy Policy',
];

const availabilityDisclaimers = [
  'Services are provided on an "as is" and "as available" basis',
  'We do not guarantee uninterrupted service availability',
  'Maintenance and updates may cause temporary service interruptions',
];

const businessResultsDisclaimers = [
  'We cannot guarantee specific business outcomes or revenue improvements',
  'Results depend on multiple factors, including client implementation',
  'Case studies and success stories are not guarantees of future performance',
];

const liabilityTerms = [
  'Our total liability will not exceed the fees paid for the services in question',
  'We are not liable for indirect, consequential, or punitive damages',
  'Liability limitations do not apply to gross negligence or willful misconduct',
  'Some jurisdictions do not allow limitation of implied warranties',
];

const indemnificationTerms = [
  'Your use or misuse of services',
  'Violation of these terms',
  'Violation of third-party rights',
  'Any content or information you provide',
];

const clientTerminationTerms = [
  'You may terminate services with 30 days written notice',
  'Fees for completed work remain due',
  'Confidentiality obligations survive termination',
];

const maxinorTerminationTerms = [
  'We may terminate for breach of terms with 15 days notice',
  'We may terminate immediately for material breach or illegal activity',
  'Refunds, if any, follow the applicable individual service agreement',
];

const disputeResolutionSteps = [
  'Good faith negotiation',
  'Mediation in Delhi, India',
  'Arbitration under the Indian Arbitration and Conciliation Act, 2015',
  'Courts in Delhi, India as a last resort',
];

const modificationTerms = [
  'We reserve the right to modify these terms at any time',
  'Modifications will be posted on our website',
  'Continued use after modifications constitutes acceptance',
  'Material changes will be notified via email',
];

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply to accessing and using the services provided by Maxinor.',
};

export default function TermsPage() {
  return (
    <LegalPage
      title={[{ text: 'Terms of ' }, { text: 'Service', className: 'text-brand' }]}
      updated="Last Updated: October 2, 2025"
      intro={
        <p>
          By accessing and using the services provided by Maxinor (&quot;we,&quot; &quot;our,&quot; &quot;company&quot;), you (&quot;client,&quot;
          &quot;you&quot;) accept and agree to be bound by these Terms of Service. If you do not agree, do not use this service.
        </p>
      }
      sections={[
        { title: 'Acceptance of Terms', body: <p className={TEXT}>Access to and use of Maxinor services is subject to these terms and provisions.</p> },
        {
          title: 'Company Information',
          body: (
            <LegalCard>
              <p>Company name: Maxinor</p>
              <p>Business name: The Venture Builders</p>
              <p>
                Contact:{' '}
                <a href="mailto:contact@mlabs.co.in" className={MAIL}>
                  contact@mlabs.co.in
                </a>
              </p>
              <p>Registered address: To be updated with registered address</p>
              <p>Governing law: Republic of India</p>
            </LegalCard>
          ),
        },
        {
          title: 'Services Description',
          body: (
            <>
              <p className={TEXT}>Maxinor provides venture building and business consulting services including:</p>
              <LegalList items={serviceDescriptions} />
            </>
          ),
        },
        {
          title: 'User Eligibility',
          body: (
            <>
              <p className={TEXT}>Our services are intended for:</p>
              <LegalList items={eligibilityRequirements} />
            </>
          ),
        },
        {
          title: 'Service Terms',
          body: (
            <>
              <p className={TEXT}>Deliverables will be as specified in individual service agreements.</p>
              <LegalSub title="5.2 Payment Terms">
                <LegalList items={paymentTerms} />
              </LegalSub>
              <LegalSub title="5.3 Intellectual Property">
                <LegalList items={intellectualPropertyTerms} />
              </LegalSub>
            </>
          ),
        },
        { title: 'User Responsibilities', body: <LegalList items={userResponsibilities} /> },
        {
          title: 'Prohibited Uses',
          body: (
            <>
              <p className={TEXT}>You may not use our services to:</p>
              <LegalList items={prohibitedUses} />
            </>
          ),
        },
        { title: 'Privacy and Data Protection', body: <LegalList items={privacyTerms} /> },
        {
          title: 'Disclaimers',
          body: (
            <>
              <LegalSub title="9.1 Service Availability">
                <LegalList items={availabilityDisclaimers} />
              </LegalSub>
              <LegalSub title="9.2 Business Results">
                <LegalList items={businessResultsDisclaimers} />
              </LegalSub>
            </>
          ),
        },
        { title: 'Limitation of Liability', body: <LegalList items={liabilityTerms} /> },
        {
          title: 'Indemnification',
          body: (
            <>
              <p className={TEXT}>
                You agree to indemnify and hold Maxinor harmless from claims, losses, damages, liabilities, and legal fees arising out of:
              </p>
              <LegalList items={indemnificationTerms} />
            </>
          ),
        },
        {
          title: 'Termination',
          body: (
            <>
              <LegalSub title="12.1 By Client">
                <LegalList items={clientTerminationTerms} />
              </LegalSub>
              <LegalSub title="12.2 By Maxinor">
                <LegalList items={maxinorTerminationTerms} />
              </LegalSub>
            </>
          ),
        },
        {
          title: 'Force Majeure',
          body: (
            <p className={TEXT}>
              Neither party is liable for delays or failures in performance resulting from circumstances beyond reasonable control, including natural
              disasters, government actions, or other unforeseeable events.
            </p>
          ),
        },
        {
          title: 'Governing Law and Jurisdiction',
          body: (
            <>
              <p className={TEXT}>These terms are governed by the laws of India. Any disputes will be resolved through:</p>
              <LegalList items={disputeResolutionSteps} ordered />
            </>
          ),
        },
        { title: 'Modifications', body: <LegalList items={modificationTerms} /> },
        {
          title: 'Severability',
          body: (
            <p className={TEXT}>
              If any provision of these terms is found unenforceable, the remaining provisions will remain in full force and effect.
            </p>
          ),
        },
        {
          title: 'Contact Information',
          body: (
            <>
              <LegalCard>
                <p>
                  Email:{' '}
                  <a href="mailto:contact@mlabs.co.in" className={MAIL}>
                    contact@mlabs.co.in
                  </a>
                </p>
                <p>Subject line: Terms of Service Inquiry</p>
              </LegalCard>
              <p className="text-sm leading-snug text-grey/80">
                These terms constitute the entire agreement between the parties regarding use of services and supersede all prior agreements.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
