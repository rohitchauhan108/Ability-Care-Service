import type { MetadataRoute } from 'next';
import { CPR_CLASSES_ENABLED, SERVICES } from '../data/siteData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://abilitycareservices.com';
  const lastModified = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/mission',
    '/services',
    ...(CPR_CLASSES_ENABLED ? ['/cpr-information'] : []),
    '/faqs',
    '/enrollment',
    '/careers',
    '/resources',
    '/testimonials',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route === '/services' || route === '/contact' ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
