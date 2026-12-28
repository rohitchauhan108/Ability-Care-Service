import type { Metadata } from 'next';
import { HomeView } from '../components/PageViews';
import { CPR_CLASSES_ENABLED } from '../data/siteData';

export const metadata: Metadata = {
  title: CPR_CLASSES_ENABLED
    ? 'Ability Care Services — Home Health, Companionship & CPR in Clermont, FL'
    : 'Ability Care Services — Home Health & Companionship in Clermont, FL',
  description:
    CPR_CLASSES_ENABLED
      ? 'Medicare-certified home health, personal home care, and AHA BLS CPR training in Clermont, Florida serving Lake, Sumter, Hernando, and Citrus counties.'
      : 'Medicare-certified home health and personal home care in Clermont, Florida serving Lake, Sumter, Hernando, and Citrus counties.',
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomeView />;
}
