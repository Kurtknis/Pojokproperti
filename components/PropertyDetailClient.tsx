'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PropertyCard } from '@/components/PropertyCard';

type PropertyDetail = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  listingType: string;
  propertyType: string;
  price: number;
  priceDisplay: string;
  listingLabel: string;
  bedrooms: number;
  bathrooms: number;
  landSize?: number | null;
  buildingSize?: number | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  cityName?: string;
  districtName?: string;
  images: { url: string; alt?: string }[];
  agent: {
    name: string;
    slug: string;
    image?: string | null;
    phone?: string | null;
    email?: string | null;
    whatsapp?: string | null;
    role?: string | null;
  } | null;
};

type Related = {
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
  city?: { slug: string } | null;
  district?: { slug: string } | null;
  agent?: { name: string; image?: string | null } | null;
}[];

export function PropertyDetailClient({
  property,
  related,
}: {
  property: PropertyDetail;
  related: Related;
}) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const images = property.images?.length ? property.images : [{ url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop', alt: property.title }];
  const mapUrl =
    property.latitude != null && property.longitude != null
      ? `https://www.google.com/maps?q=${property.latitude},${property.longitude}&output=embed`
      : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6666666666665!2d106.6528!3d-6.3022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDgnNyJTIDEwNsKwMzknMTAnMCJF!5e0!3m2!1sen!2sid!4v1';

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-card-lg overflow-hidden bg-surface border border-[var(--color-border)]">
            <div className="relative aspect-[16/10]">
              <Image
                src={images[galleryIndex]?.url ?? images[0].url}
                alt={images[galleryIndex]?.alt ?? `${property.title} - ${property.propertyType}`}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setGalleryIndex(i)}
                    className={`relative flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                      galleryIndex === i ? 'border-primary' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.url} alt={img.alt ?? ''} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-card-lg bg-surface border border-[var(--color-border)] p-6">
            <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] mb-4">Spesifikasi</h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <dt className="text-sm text-[var(--color-text-muted)]">Tipe</dt>
                <dd className="font-medium capitalize">{property.propertyType}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-text-muted)]">Status</dt>
                <dd className="font-medium">{property.listingLabel}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-text-muted)]">Kamar tidur</dt>
                <dd className="font-medium">{property.bedrooms}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-text-muted)]">Kamar mandi</dt>
                <dd className="font-medium">{property.bathrooms}</dd>
              </div>
              {(property.landSize ?? property.buildingSize) != null && (
                <div>
                  <dt className="text-sm text-[var(--color-text-muted)]">Luas</dt>
                  <dd className="font-medium">{property.landSize ?? property.buildingSize} m²</dd>
                </div>
              )}
              {property.districtName && (
                <div>
                  <dt className="text-sm text-[var(--color-text-muted)]">Lokasi</dt>
                  <dd className="font-medium">{property.districtName}, {property.cityName}</dd>
                </div>
              )}
            </dl>
          </div>

          {property.description && (
            <div className="rounded-card-lg bg-surface border border-[var(--color-border)] p-6">
              <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] mb-4">Deskripsi</h2>
              <p className="text-[var(--color-text-muted)] whitespace-pre-line">{property.description}</p>
            </div>
          )}

          <div className="rounded-card-lg overflow-hidden bg-surface border border-[var(--color-border)]">
            <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] p-4 border-b border-[var(--color-border)]">
              Lokasi
            </h2>
            <div className="aspect-[16/10] min-h-[280px]">
              <iframe
                title="Peta lokasi properti"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[280px]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-card-lg bg-surface border border-[var(--color-border)] p-6">
              <p className="text-primary font-semibold text-2xl">{property.priceDisplay}</p>
              <p className="text-sm text-[var(--color-text-muted)] mt-1 capitalize">{property.listingLabel}</p>
              <h1 className="font-heading text-xl font-bold text-[var(--color-text)] mt-4">{property.title}</h1>
              {property.address && (
                <p className="text-sm text-[var(--color-text-muted)] mt-2">{property.address}</p>
              )}
            </div>

            {property.agent && (
              <div className="rounded-card-lg bg-surface border border-[var(--color-border)] p-6">
                <h3 className="font-heading font-semibold text-[var(--color-text)] mb-4">Hubungi Agen</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[var(--color-surface-hover)]">
                    {property.agent.image ? (
                      <Image
                        src={property.agent.image}
                        alt={property.agent.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-lg font-heading font-bold text-primary/60">
                        {property.agent.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <Link
                      href={`/agents/${property.agent.slug}`}
                      className="font-medium text-[var(--color-text)] hover:text-primary"
                    >
                      {property.agent.name}
                    </Link>
                    {property.agent.role && (
                      <p className="text-sm text-[var(--color-text-muted)]">{property.agent.role}</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {property.agent.whatsapp && (
                    <a
                      href={`https://wa.me/${property.agent.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-3 rounded-card bg-green-600 text-white font-medium text-sm hover:bg-green-700 transition-colors"
                    >
                      WhatsApp
                    </a>
                  )}
                  {property.agent.phone && (
                    <a
                      href={`tel:${property.agent.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center justify-center px-4 py-3 rounded-card border border-[var(--color-border)] text-[var(--color-text)] font-medium text-sm hover:border-primary/50 transition-colors"
                    >
                      Telepon
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="rounded-card-lg bg-surface border border-[var(--color-border)] p-6">
              <h3 className="font-heading font-semibold text-[var(--color-text)] mb-4">Kirim Pertanyaan</h3>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Nama"
                  className="w-full px-4 py-2.5 rounded-card bg-bg border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] text-sm"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2.5 rounded-card bg-bg border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] text-sm"
                />
                <input
                  type="tel"
                  placeholder="No. HP"
                  className="w-full px-4 py-2.5 rounded-card bg-bg border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] text-sm"
                />
                <textarea
                  placeholder="Pertanyaan Anda"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-card bg-bg border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] text-sm resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-card bg-primary text-bg font-semibold text-sm hover:opacity-95 transition-opacity"
                >
                  Kirim
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] mb-6">Properti Terkait</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
