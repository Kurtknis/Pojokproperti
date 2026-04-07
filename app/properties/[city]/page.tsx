import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PropertyListingsClient } from '@/components/PropertyListingsClient';
import { staticCities } from '@/lib/data-static';
import { SITE_NAME } from '@/lib/seo';

export async function generateStaticParams() {
  return staticCities.map((city) => ({ city: city.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const cityObj = staticCities.find((c) => c.slug === city);
  if (!cityObj) return { title: 'Properti' };
  const title = `Properti di ${cityObj.name} | ${SITE_NAME}`;
  const description = `Cari rumah, apartemen, villa di ${cityObj.name}. Daftar properti terbaru.`;
  return { title, description };
}

export default async function PropertiesByCityPage({ params }: Props) {
  const { city } = await params;
  const cityObj = staticCities.find((c) => c.slug === city);
  if (!cityObj) notFound();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
          Properti di {cityObj.name}
        </h1>
        <p className="text-[var(--color-text-muted)] mb-8">
          Daftar properti di {cityObj.name}. Filter menurut tipe dan harga.
        </p>
        <Suspense fallback={<div className="animate-pulse h-96 rounded-card bg-surface" />}>
          <PropertyListingsClient defaultCity={cityObj.name} />
        </Suspense>
      </div>
    </div>
  );
}
