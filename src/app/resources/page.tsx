import type { Metadata } from 'next';
import { ResourcesView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Family Guide to Home Health & Home Care',
  description:
    'How to choose between home health and home care, what Medicare covers, signs it is time for help, and how to start care in Clermont, FL.',
  alternates: { canonical: '/resources' },
};

export default function Page() {
  return <ResourcesView />;
}
