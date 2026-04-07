export const dynamic = 'force-static';

import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import {
  staticProperties,
  staticAgents,
  staticCities,
  staticDistricts,
} from '@/lib/data-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/properti`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/agents`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/tentang`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const properties = staticProperties
    .filter((p) => p.status === 'active')
    .map((p) => {
      const city = staticCities.find((c) => c.id === p.cityId);
      const citySlug = city?.slug ?? 'jakarta';
      return {
        url: `${base}/${p.listingType}/${citySlug}/${p.propertyType}/${p.slug}-${p.id}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      };
    });

  const agents = staticAgents.map((a) => ({
    url: `${base}/agents/${a.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const locationPages: MetadataRoute.Sitemap = staticCities.flatMap((c) => {
    const cityUrl = {
      url: `${base}/properties/${c.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    };
    const districts = staticDistricts.filter((d) => d.cityId === c.id);
    const districtUrls = districts.map((d) => ({
      url: `${base}/properties/${c.slug}/${d.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));
    return [cityUrl, ...districtUrls];
  });

  return [...pages, ...properties, ...agents, ...locationPages];
}
