import type { Metadata } from 'next';
import { LegalCard, LegalList, LegalPage, LegalSub, MAIL, TEXT } from '@/components/legal/LegalPage';
import { cn } from '@/lib/utils';

const complianceLaws = [
  'Information Technology Act, 2000',
  'IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011',
  'Digital Personal Data Protection Act, 2023 (DPDP Act)',
  'Other applicable Indian privacy laws',
];

const personalInformation = [
  'Contact details: name, email address, phone number, company name',
  'Professional information: job title, company size, industry, revenue range',
  'Communication data: messages, feedback, support requests',
  'Business information: company details, business challenges, and goals',
];

const sensitiveInformation = [
  'Financial information: revenue figures and funding details, with explicit consent',
  'Business strategy: confidential business plans and strategies',
  'Performance data: business metrics and KPIs',
];

const technicalInformation = [
  'Website usage: IP address, browser type, and device information',
  'Cookies and tracking technologies as described in our Cookie Policy',
  'Log data such as access times, pages viewed, and referring URLs',
];

const directCollection = [
  'Contact forms and service inquiries',
  'Consultation meetings and calls',
  'Email correspondence',
  'Service delivery processes',
];

const automaticCollection = [
  'Website cookies and analytics',
  'Server logs and access data',
  'Third-party integrations, with consent where required',
];

const serviceDelivery = [
  'Providing consulting and venture building services',
  'Conducting business assessments and analysis',
  'Developing customized solutions and strategies',
  'Communicating regarding services',
];

const businessOperations = [
  'Client relationship management',
  'Invoice generation and payment processing',
  'Performance monitoring and improvement',
  'Legal compliance and record keeping',
];

const marketingUses = [
  'Sending newsletters and updates, with consent',
  'Sharing relevant industry insights',
  'Sending event invitations and announcements',
  'Developing case studies, with explicit consent',
];

const legalBases = [
  'Consent for sensitive data and marketing communications',
  'Contract performance for data necessary to deliver services',
  'Legitimate interest for business operations and improvement',
  'Legal compliance for regulatory and tax obligations',
];

const thirdPartyProviders = [
  'IT service providers and hosting companies',
  'Payment processors and financial institutions',
  'Analytics and marketing platforms',
  'Professional advisors, including legal and accounting advisors',
];

const legalRequirements = [
  'Government agencies and regulatory bodies',
  'Law enforcement when legally required',
  'Court orders and legal proceedings',
  'Tax authorities and compliance requirements',
];

const businessTransfers = [
  'Mergers, acquisitions, or asset sales, with notice',
  'Corporate restructuring or ownership changes',
];

const technicalSafeguards = [
  'Encryption of sensitive data in transit and at rest',
  'Regular security assessments and updates',
  'Access controls and user authentication',
  'Network security and firewall protection',
];

const organizationalMeasures = [
  'Employee training on data protection',
  'Confidentiality agreements with staff',
  'Regular privacy policy reviews',
  'Incident response procedures',
];

const retentionRules = [
  'Service data: retained for the duration of engagement plus 7 years',
  'Marketing data: retained until consent is withdrawn',
  'Legal records: retained as required by applicable law',
  'Website analytics: retained for 26 months from collection',
  'Communication records: retained for 5 years for business purposes',
];

const accessRights = [
  'Right to know what personal data we process',
  'Right to obtain copies of your data',
  'Right to information about processing purposes',
];

const correctionRights = [
  'Right to correct inaccurate personal data',
  'Right to complete incomplete data',
  'Right to update outdated information',
];

const erasureRights = [
  'Right to erasure, including the right to be forgotten',
  'Right to data portability',
  'Right to restrict processing',
];

const consentRights = [
  'Right to withdraw consent at any time',
  'Right to object to processing',
  'Right to opt out of marketing communications',
];

const grievanceSteps = [
  'Submit a written complaint via email',
  'We will acknowledge receipt within 72 hours',
  'We will investigate and aim to resolve the matter within 30 days',
  'An appeal process is available if you are not satisfied',
];

const crossBorderTransfers = [
  'Data may be transferred to trusted international service providers',
  'Adequate safeguards are implemented for international transfers',
  'Transfers comply with applicable data transfer restrictions',
  'User consent is obtained where required',
];

const cookieUses = [
  'Essential website functionality',
  'Analytics and performance monitoring',
  'Marketing and advertising, with consent',
  'User preference management',
];

const childrenPrivacy = [
  'Our services are not intended for individuals under 18',
  'We do not knowingly collect data from minors',
  "Parents or guardians can request deletion of a minor's data",
  'Enhanced protections apply to any minor data collected',
];

const breachNotification = [
  'Users are notified within 72 hours of high-risk breaches',
  'Regulatory authorities are notified as required by law',
  'Our breach response plan is activated immediately',
  'Remedial measures are communicated transparently',
];

const policyUpdates = [
  'This policy is reviewed annually or as needed',
  'Material changes are communicated via email',
  'Continued use implies acceptance of changes',
  'Previous versions are archived for reference',
];

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Maxinor collects, uses, discloses, and safeguards your information when you visit mlabs.co.in or engage our services.',
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title={[{ text: 'Privacy ' }, { text: 'Policy', className: 'text-brand' }]}
      updated="Last Updated: October 2, 2025"
      intro={
        <p>
          Maxinor (&quot;we,&quot; &quot;our,&quot; &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect,
          use, disclose, and safeguard your information when you visit{' '}
          <a href="https://mlabs.co.in" className={MAIL}>
            mlabs.co.in
          </a>{' '}
          or engage our services.
        </p>
      }
      sections={[
        {
          title: 'Introduction',
          body: (
            <>
              <p className={TEXT}>This policy is designed to comply with the following frameworks:</p>
              <LegalList items={complianceLaws} />
            </>
          ),
        },
        {
          title: 'Information We Collect',
          body: (
            <>
              <LegalSub title="2.1 Personal Information">
                <LegalList items={personalInformation} />
              </LegalSub>
              <LegalSub title="2.2 Sensitive Personal Data">
                <LegalList items={sensitiveInformation} />
              </LegalSub>
              <LegalSub title="2.3 Technical Information">
                <LegalList items={technicalInformation} />
              </LegalSub>
            </>
          ),
        },
        {
          title: 'How We Collect Information',
          body: (
            <>
              <LegalSub title="3.1 Direct Collection">
                <LegalList items={directCollection} />
              </LegalSub>
              <LegalSub title="3.2 Automatic Collection">
                <LegalList items={automaticCollection} />
              </LegalSub>
            </>
          ),
        },
        {
          title: 'Purpose of Data Processing',
          body: (
            <>
              <p className={TEXT}>We process your data for the following purposes:</p>
              <LegalSub title="4.1 Service Delivery">
                <LegalList items={serviceDelivery} />
              </LegalSub>
              <LegalSub title="4.2 Business Operations">
                <LegalList items={businessOperations} />
              </LegalSub>
              <LegalSub title="4.3 Marketing and Communications">
                <LegalList items={marketingUses} />
              </LegalSub>
            </>
          ),
        },
        { title: 'Legal Basis for Processing', body: <LegalList items={legalBases} /> },
        {
          title: 'Data Sharing and Disclosure',
          body: (
            <>
              <LegalSub title="6.1 Third-Party Service Providers">
                <LegalList items={thirdPartyProviders} />
              </LegalSub>
              <LegalSub title="6.2 Legal Requirements">
                <LegalList items={legalRequirements} />
              </LegalSub>
              <LegalSub title="6.3 Business Transfers">
                <LegalList items={businessTransfers} />
              </LegalSub>
            </>
          ),
        },
        {
          title: 'Data Security',
          body: (
            <>
              <LegalSub title="7.1 Technical Safeguards">
                <LegalList items={technicalSafeguards} />
              </LegalSub>
              <LegalSub title="7.2 Organizational Measures">
                <LegalList items={organizationalMeasures} />
              </LegalSub>
            </>
          ),
        },
        { title: 'Data Retention', body: <LegalList items={retentionRules} /> },
        {
          title: 'Your Rights (Under DPDP Act 2023)',
          body: (
            <>
              <LegalSub title="9.1 Access and Transparency">
                <LegalList items={accessRights} />
              </LegalSub>
              <LegalSub title="9.2 Correction and Completion">
                <LegalList items={correctionRights} />
              </LegalSub>
              <LegalSub title="9.3 Erasure and Portability">
                <LegalList items={erasureRights} />
              </LegalSub>
              <LegalSub title="9.4 Consent Management">
                <LegalList items={consentRights} />
              </LegalSub>
            </>
          ),
        },
        {
          title: 'Grievance Redressal',
          body: (
            <>
              <LegalSub title="10.1 Data Protection Officer">
                <div className={cn(TEXT, 'space-y-1')}>
                  <p>
                    Contact:{' '}
                    <a href="mailto:privacy@mlabs.co.in" className={MAIL}>
                      privacy@mlabs.co.in
                    </a>
                  </p>
                  <p>Response time: within 30 days of complaint</p>
                  <p>Escalation: Data Protection Board of India, when established</p>
                </div>
              </LegalSub>
              <LegalSub title="10.2 Complaint Process">
                <LegalList items={grievanceSteps} ordered />
              </LegalSub>
            </>
          ),
        },
        { title: 'Cross-Border Data Transfers', body: <LegalList items={crossBorderTransfers} /> },
        {
          title: 'Cookies and Tracking Technologies',
          body: (
            <>
              <p className={TEXT}>We use cookies for the following purposes:</p>
              <LegalList items={cookieUses} />
              <p className={TEXT}>Detailed information is available in our Cookie Policy.</p>
            </>
          ),
        },
        { title: "Children's Privacy", body: <LegalList items={childrenPrivacy} /> },
        { title: 'Data Breach Notification', body: <LegalList items={breachNotification} /> },
        { title: 'Updates to Privacy Policy', body: <LegalList items={policyUpdates} /> },
        {
          title: 'Contact Information',
          body: (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
                <LegalCard title="Data Protection Queries">
                  <p>
                    Email:{' '}
                    <a href="mailto:privacy@mlabs.co.in" className={MAIL}>
                      privacy@mlabs.co.in
                    </a>
                  </p>
                  <p>Subject: Privacy Policy Inquiry</p>
                  <p>Response time: 72 hours</p>
                </LegalCard>
                <LegalCard title="General Contact">
                  <p>
                    Email:{' '}
                    <a href="mailto:contact@mlabs.co.in" className={MAIL}>
                      contact@mlabs.co.in
                    </a>
                  </p>
                  <p>Phone: +91 98119 96965</p>
                </LegalCard>
              </div>
              <p className="text-sm leading-snug text-grey/80">This Privacy Policy is effective as of October 2, 2025 and supersedes all previous versions.</p>
            </>
          ),
        },
      ]}
    />
  );
}
