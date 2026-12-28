import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CprView } from '../../components/PageViews';
import { CPR_CLASSES_ENABLED, CPR_PAGE_ENABLED, CPR_COURSES, SITE_INFO } from '../../data/siteData';

export const metadata: Metadata = {
  title: 'CPR Information: BLS & CPR Classes in Clermont, FL',
  description:
    'BLS Provider, hands-on skills session, and blended learning course descriptions, prices, and class policies from Ability Care Services in Clermont, FL.',
  alternates: { canonical: '/cpr-information' },
};

export default function Page() {
  // Temporary redirect when the page is turned off, so old links and bookmarks still work.
  if (!CPR_PAGE_ENABLED) redirect('/');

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
      {/* Course listings are only offered to search engines while classes are running. */}
      {CPR_CLASSES_ENABLED && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
        />
      )}
      <CprView />
    </>
  );
}
