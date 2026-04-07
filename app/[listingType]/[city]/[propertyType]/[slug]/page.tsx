import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PropertyDetailClient } from '@/components/PropertyDetailClient';
import { getStaticPropertyById, getStaticPropertiesForCards, staticCities, staticDistricts, staticAgents, staticProperties } from '@/lib/data-static';
import { SITE_NAME, SITE_URL, formatPrice } from '@/lib/seo';

export async function generateStaticParams() {
  return staticProperties.map((property) => {
    const city = staticCities.find((c) => c.id === property.cityId);
    return {
      listingType: property.listingType,
      city: city?.slug ?? 'unknown',
      propertyType: property.propertyType,
      slug: `${property.slug}-${property.id}`,
    };
  });
}

type Props = { params: Promise<{ listingType: string; city: string; propertyType: string; slug: string }> };

function extractIdFromSlug(slug: string): string | null {
  const parts = slug.split('-');
  const last = parts[parts.length - 1];
  if (last?.startsWith('p') && /^p\d+$/.test(last)) return last;
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { listingType, city, propertyType, slug } = await params;
  const id = extractIdFromSlug(slug);
  if (!id) return { title: 'Properti' };
  const prop = getStaticPropertyById(id);
  if (!prop) return { title: 'Properti' };
  const cityName = staticCities.find((c) => c.slug === city)?.name ?? city;
  const title = `${prop.propertyType} for ${prop.listingType === 'rent' ? 'Rent' : 'Sale'} in ${cityName} – ${prop.bedrooms} BR | ${SITE_NAME}`;
  const description = `Explore this ${prop.bedrooms}-bedroom ${prop.propertyType} located in ${prop.address}. View photos, pricing, and contact the agent today.`;
  const url = `${SITE_URL}/${listingType}/${city}/${propertyType}/${slug}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: prop.images?.[0] ? [{ url: prop.images[0].url, alt: prop.images[0].alt ?? prop.title }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: url },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { listingType, city, propertyType, slug } = await params;
  const id = extractIdFromSlug(slug);
  if (!id) notFound();
  const prop = getStaticPropertyById(id);
  if (!prop || prop.status !== 'active') notFound();

  const cityObj = staticCities.find((c) => c.id === prop.cityId);
  const districtObj = staticDistricts.find((d) => d.id === prop.districtId);
  const agent = staticAgents.find((a) => a.id === prop.agentId);
  const allForCards = getStaticPropertiesForCards();
  const related = allForCards
    .filter((p) => p.id !== prop.id && (p.cityId === prop.cityId || p.propertyType === prop.propertyType))
    .slice(0, 3);

  const listingLabel = prop.listingType === 'rent' ? 'Sewa' : 'Dijual';
  const priceStr = prop.priceDisplay ?? formatPrice(prop.price);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: prop.title,
    description: prop.description,
    url: `${SITE_URL}/${listingType}/${city}/${propertyType}/${slug}`,
    ...(prop.address && {
      address: {
        '@type': 'PostalAddress',
        addressLocality: districtObj?.name,
        addressRegion: cityObj?.name,
        streetAddress: prop.address,
      },
    }),
    ...(prop.latitude != null &&
      prop.longitude != null && {
        geo: {
          '@type': 'GeoCoordinates',
          latitude: prop.latitude,
          longitude: prop.longitude,
        },
      }),
    numberOfRooms: prop.bedrooms,
    numberOfBathroomsTotal: prop.bathrooms,
    floorSize: prop.buildingSize
      ? { '@type': 'QuantitativeValue', value: prop.buildingSize, unitCode: 'MTK' }
      : undefined,
    ...(prop.images?.[0] && { image: prop.images.map((i) => i.url) }),
    offers: {
      '@type': 'Offer',
      price: Number(prop.price),
      priceCurrency: 'IDR',
    },
    ...(agent && {
      listingAgent: {
        '@type': 'RealEstateAgent',
        name: agent.name,
        image: agent.image,
        telephone: agent.phone,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <nav className="text-sm text-[var(--color-text-muted)] mb-6">
            <Link href="/" className="hover:text-primary">Beranda</Link>
            <span className="mx-2">/</span>
            <Link href="/properti" className="hover:text-primary">Properti</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-text)]">{prop.title}</span>
          </nav>

          <PropertyDetailClient
            property={{
              ...prop,
              priceDisplay: priceStr,
              listingLabel,
              cityName: cityObj?.name,
              districtName: districtObj?.name,
              agent: agent
                ? {
                    name: agent.name,
                    slug: agent.slug,
                    image: agent.image,
                    phone: agent.phone,
                    email: agent.email,
                    whatsapp: agent.whatsapp,
                    role: agent.role,
                  }
                : null,
            }}
            related={related}
          />
        </div>
      </div>
    </>
  );
}
