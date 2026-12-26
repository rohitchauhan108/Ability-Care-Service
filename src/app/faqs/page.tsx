import type { Metadata } from 'next';
import { FaqsView } from '../../components/PageViews';
import { SITE_INFO } from '../../data/siteData';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions — Home Health, Home Care & CPR',
  description:
    'Answers about Medicare-certified home health, companion care, doctor referrals, background screening, service counties, and AHA CPR classes.',
  alternates: { canonical: '/faqs' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which counties does Ability Care Services serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We are headquartered in Clermont, FL and serve Hernando, Lake, Sumter, and Citrus counties.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Ability Care Services Medicare-certified?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. We are a Medicare-certified home health provider (${SITE_INFO.medicareCcn}) and licensed in Florida (${SITE_INFO.licenseAhca}).`,
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a doctor’s referral for home health services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Skilled nursing, physical therapy, occupational therapy, speech therapy, and home health aide services typically require a physician order. Non-medical companion, homemaker, and appointment support can be arranged directly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where are AHA BLS & CPR classes held?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We hold classes at our Clermont training site (635 W. Highway 50, Suite E)—or our instructors can come directly to your facility or group.',
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqsView />
    </>
  );
}
