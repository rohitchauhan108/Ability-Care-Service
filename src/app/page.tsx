import type { Metadata } from 'next';
import { HomeView } from '../components/PageViews';

export const metadata: Metadata = {
  title: 'Ability Care Services — Home Health, Companionship & CPR in Clermont, FL',
  description:
    'Medicare-certified home health, personal home care, and AHA BLS CPR training in Clermont, Florida serving Lake, Sumter, Hernando, and Citrus counties.',
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomeView />;
}
