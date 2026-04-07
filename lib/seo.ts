export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rumahimpian-tangsel.example.com';
export const SITE_NAME = 'Rumah Impian Tangerang Selatan';
export const DEFAULT_TITLE = `${SITE_NAME} | Properti & Agen`;
export const DEFAULT_DESCRIPTION =
  'Agen properti terpercaya di Tangerang Selatan. Cari rumah, apartemen, dan investasi di BSD, Alam Sutera, Bintaro. Konsultasi gratis.';

export function formatPrice(value: number): string {
  if (value >= 1e9) return `Rp ${(value / 1e9).toFixed(1)} M`;
  if (value >= 1e6) return `Rp ${(value / 1e6).toFixed(0)} Jt`;
  return `Rp ${value.toLocaleString('id-ID')}`;
}

/** SEO-friendly slug from title */
export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/** Property URL: /buy/{city}/{property-type}/{title}-{id} or /rent/... */
export function getPropertyUrl(
  listingType: 'buy' | 'rent',
  citySlug: string,
  propertyTypeSlug: string,
  titleSlug: string,
  id: string
): string {
  const segment = [listingType, citySlug, propertyTypeSlug, `${titleSlug}-${id}`].filter(Boolean).join('/');
  return `/${segment}`;
}

/** Agent URL: /agents/{agent-slug} */
export function getAgentUrl(agentSlug: string): string {
  return `/agents/${agentSlug}`;
}

/** Location: /properties/{city} or /properties/{city}/{district} or /properties/{city}/{propertyType} */
export function getPropertiesByCityUrl(citySlug: string): string {
  return `/properties/${citySlug}`;
}

export function getPropertiesByCityDistrictUrl(citySlug: string, districtSlug: string): string {
  return `/properties/${citySlug}/${districtSlug}`;
}

export function getPropertiesByCityTypeUrl(citySlug: string, propertyTypeSlug: string): string {
  return `/properties/${citySlug}/${propertyTypeSlug}`;
}
