import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PropertyListingsClient } from '@/components/PropertyListingsClient';
import { staticCities, staticDistricts } from '@/lib/data-static';
import { SITE_NAME } from '@/lib/seo';

export async function generateStaticParams() {
  return staticCities.flatMap((city) =>
    staticDistricts
      .filter((district) => district.cityId === city.id)
      .map((district) => ({ city: city.slug, district: district.slug }))
  );
}

type Props = { params: Promise<{ city: string; district: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, district } = await params;
  const cityObj = staticCities.find((c) => c.slug === city);
  const districtObj = staticDistricts.find((d) => d.slug === district && d.cityId === cityObj?.id);
  if (!cityObj || !districtObj) return { title: 'Properti' };
  const title = `Properti di ${districtObj.name}, ${cityObj.name} | ${SITE_NAME}`;
  const description = `Cari rumah, apartemen, villa di ${districtObj.name}, ${cityObj.name}.`;
  return { title, description };
}

export default async function PropertiesByCityDistrictPage({ params }: Props) {
  const { city, district } = await params;
  const cityObj = staticCities.find((c) => c.slug === city);
  const districtObj = staticDistricts.find((d) => d.slug === district && d.cityId === cityObj?.id);
  if (!cityObj || !districtObj) notFound();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
          Properti di {districtObj.name}, {cityObj.name}
        </h1>
        <p className="text-[var(--color-text-muted)] mb-8">
          Daftar properti di kawasan {districtObj.name}.
        </p>
        <Suspense fallback={<div className="animate-pulse h-96 rounded-card bg-surface" />}>
          <PropertyListingsClient defaultCity={cityObj.name} defaultDistrict={districtObj.name} />
        </Suspense>
      </div>
    </div>
  );
}
