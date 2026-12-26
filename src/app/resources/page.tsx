import type { Metadata } from 'next';
import { ResourcesView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Resources & Client Satisfaction Survey',
  description:
    'Helpful caregiving directories, Medicare guidance, and the Ability Care Services Client Satisfaction Survey.',
  alternates: { canonical: '/resources' },
};

export default function Page() {
  return <ResourcesView />;
}
