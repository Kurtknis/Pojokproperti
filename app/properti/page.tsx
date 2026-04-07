import { Suspense } from 'react';
import { Metadata } from 'next';
import { PropertyListingsClient } from '@/components/PropertyListingsClient';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Daftar Properti',
  description: `Daftar properti terkurasi di Tangerang Selatan: rumah, apartemen, villa, ruko. BSD, Alam Sutera, Bintaro. ${SITE_NAME}.`,
  openGraph: {
    title: `Daftar Properti | ${SITE_NAME}`,
    description: 'Cari rumah, apartemen, villa di Tangerang Selatan. Filter menurut lokasi, harga, dan tipe.',
  },
};

function ListingsFallback() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-pulse">
      <aside className="lg:w-64 h-96 rounded-card bg-surface" />
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-card-lg bg-surface h-80" />
        ))}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
          Cari Properti
        </h1>
        <p className="text-[var(--color-text-muted)] mb-8">
          Temukan rumah, apartemen, atau investasi sesuai kriteria Anda.
        </p>
        <Suspense fallback={<ListingsFallback />}>
          <PropertyListingsClient />
        </Suspense>
      </div>
    </div>
  );
}
