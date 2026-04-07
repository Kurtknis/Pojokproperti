'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HeroSearch } from '@/components/HeroSearch';
import { PropertyCard } from '@/components/PropertyCard';
import { AgentCard } from '@/components/AgentCard';
import { SponsorBar } from '@/components/SponsorBar';
import { TestimonialsSection } from '@/components/TestimonialsSection';

type PropertyCardData = {
  id: string;
  title: string;
  slug: string;
  listingType: string;
  propertyType: string;
  price: number;
  priceDisplay?: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  landSize?: number | null;
  buildingSize?: number | null;
  images: { url: string; alt?: string }[];
  agent?: { name: string; image?: string | null } | null;
  city?: { slug: string } | null;
  district?: { slug: string } | null;
};

type AgentData = {
  id: string;
  name: string;
  slug: string;
  role?: string | null;
  image?: string | null;
  rating?: number | null;
  reviewCount?: number;
  specialties?: string[];
};

type LocationData = {
  id: string;
  name: string;
  slug: string;
  cityName: string;
  citySlug: string;
};

type Props = {
  featuredForCards: PropertyCardData[];
  latestForCards: PropertyCardData[];
  agents: AgentData[];
  locations: LocationData[];
};

export function HomePageClient({
  featuredForCards,
  latestForCards,
  agents,
  locations,
}: Props) {
  return (
    <>
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] via-[var(--color-bg-soft)] to-[var(--color-bg)]" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent/15 rounded-full blur-3xl" />
        <div className="relative z-10 w-full max-w-4xl text-center">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Properti Tangerang Selatan & Sekitarnya
          </motion.span>
          <motion.h1
            className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-[var(--color-text)] leading-tight"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Temukan <span className="text-primary">Rumah Impian</span> Anda
          </motion.h1>
          <motion.p
            className="mt-4 text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Cari rumah, apartemen, atau investasi dengan layanan profesional dan terpercaya.
          </motion.p>
          <div className="mt-10 w-full">
            <HeroSearch />
          </div>
        </div>
      </section>

      <SponsorBar />
      <TestimonialsSection />

      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)]">
                Properti Unggulan
              </h2>
              <p className="mt-2 text-[var(--color-text-muted)]">Pilihan properti terkurasi untuk Anda</p>
            </div>
            <Link href="/properti" className="inline-flex items-center font-medium text-primary hover:underline">
              Lihat semua →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredForCards.slice(0, 6).map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-[var(--color-bg-soft)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
            Lokasi Populer
          </h2>
          <p className="text-[var(--color-text-muted)] mb-10">Jelajahi properti di kawasan favorit</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {locations.map((loc) => (
              <Link
                key={loc.id}
                href={`/properties/${loc.citySlug}/${loc.slug}`}
                className="block p-4 rounded-card bg-surface border border-[var(--color-border)] hover:border-primary/40 transition-colors text-center"
              >
                <span className="font-medium text-[var(--color-text)]">{loc.name}</span>
                <span className="block text-sm text-[var(--color-text-muted)] mt-0.5">{loc.cityName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4" id="agen-kami">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)]">
                Agen Terpercaya
              </h2>
              <p className="mt-2 text-[var(--color-text-muted)]">Tim profesional siap membantu Anda</p>
            </div>
            <Link href="/agents" className="inline-flex items-center font-medium text-primary hover:underline">
              Semua agen →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((agent, i) => (
              <AgentCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-[var(--color-bg-soft)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)]">
                Listing Terbaru
              </h2>
              <p className="mt-2 text-[var(--color-text-muted)]">Properti baru ditambahkan</p>
            </div>
            <Link href="/properti" className="inline-flex items-center font-medium text-primary hover:underline">
              Lihat semua →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestForCards.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
            Wawasan Pasar
          </h2>
          <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl">
            Tips dan tren properti di Tangerang Selatan, BSD, Alam Sutera, dan sekitarnya.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-card-lg bg-surface border border-[var(--color-border)]">
              <h3 className="font-heading font-semibold text-lg text-[var(--color-text)]">
                Properti Terkurasi
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Setiap listing kami diverifikasi untuk memastikan kualitas dan legalitas.
              </p>
            </div>
            <div className="p-6 rounded-card-lg bg-surface border border-[var(--color-border)]">
              <h3 className="font-heading font-semibold text-lg text-[var(--color-text)]">
                Agen Berpengalaman
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Tim profesional siap membantu dari pencarian hingga proses jual-beli.
              </p>
            </div>
            <div className="p-6 rounded-card-lg bg-surface border border-[var(--color-border)]">
              <h3 className="font-heading font-semibold text-lg text-[var(--color-text)]">
                Wilayah Fokus
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Spesialis Tangerang Selatan: BSD, Alam Sutera, Ciputat, dan sekitarnya.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 bg-surface border-t border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[var(--color-text)]">
            Siap menemukan properti impian?
          </h2>
          <p className="mt-3 text-[var(--color-text-muted)]">Hubungi agen kami untuk konsultasi gratis.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/agents"
              className="inline-flex items-center justify-center px-6 py-3 rounded-card bg-primary text-bg font-semibold hover:opacity-95 transition-opacity"
            >
              Hubungi Agen
            </Link>
            <Link
              href="/properti"
              className="inline-flex items-center justify-center px-6 py-3 rounded-card border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"
            >
              Lihat Properti
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
