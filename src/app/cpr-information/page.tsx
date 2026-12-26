import type { Metadata } from 'next';
import { CprView } from '../../components/PageViews';
import { CPR_COURSES, SITE_INFO } from '../../data/siteData';

export const metadata: Metadata = {
  title: 'AHA BLS & CPR Classes in Clermont, FL',
  description:
    'AHA BLS Provider Course, Heartcode BLS Hands-On Skills Session, and Blended CPR training at our Clermont site or on-site at your facility.',
  alternates: { canonical: '/cpr-information' },
};

export default function Page() {
  const coursesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AHA BLS & CPR Training Courses',
    itemListElement: CPR_COURSES.map((course, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        name: course.title,
        description: course.description,
        provider: {
          '@type': 'Organization',
          name: SITE_INFO.name,
          sameAs: 'https://abilitycareservices.com',
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
      />
      <CprView />
    </>
  );
}
