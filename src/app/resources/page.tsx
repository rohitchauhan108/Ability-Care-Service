import type { Metadata } from 'next';
import { ResourcesView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Home Health Care Resources',
  description:
    'Medicare guidance, caregiver support, trusted health organizations, and employee forms from Ability Care Services in Clermont, FL.',
  alternates: { canonical: '/resources' },
};

export default function Page() {
  return <ResourcesView />;
}
