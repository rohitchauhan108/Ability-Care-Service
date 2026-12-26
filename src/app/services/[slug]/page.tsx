import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailView } from '../../../components/PageViews';
import { SERVICES, SITE_INFO } from '../../../data/siteData';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} — ${service.categoryLabel} in Clermont, FL`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${SITE_INFO.name}`,
      description: service.description,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.categoryLabel,
    description: service.description,
    provider: {
      '@type': 'MedicalBusiness',
      name: SITE_INFO.name,
      telephone: '+1-352-227-1411',
    },
    areaServed: ['Lake County, FL', 'Sumter County, FL', 'Hernando County, FL', 'Citrus County, FL'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailView slug={service.slug} />
    </>
  );
}
