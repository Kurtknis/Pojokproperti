'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

type Property = {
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
  video?: string | null;
  agent?: { name: string; image?: string | null } | null;
  city?: { slug: string } | null;
  district?: { slug: string } | null;
};

function formatPrice(value: number): string {
  if (value >= 1e9) return `Rp ${(value / 1e9).toFixed(1)} M`;
  if (value >= 1e6) return `Rp ${(value / 1e6).toFixed(0)} Jt`;
  return `Rp ${value.toLocaleString('id-ID')}`;
}

function getPropertyUrl(p: Property): string {
  const citySlug = p.city?.slug ?? 'jakarta';
  const typeSlug = p.propertyType ?? 'rumah';
  const titleSlug = p.slug ?? p.id;
  return `/${p.listingType}/${citySlug}/${typeSlug}/${titleSlug}-${p.id}`;
}

export function PropertyCard({
  property,
  index = 0,
}: {
  property: Property;
  index?: number;
}) {
  const img = property.images?.[0];
  const priceStr = property.priceDisplay ?? formatPrice(property.price);
  const url = getPropertyUrl(property);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="group"
    >
      <Link href={url} className="block rounded-card-lg overflow-hidden bg-surface border border-[var(--color-border)] hover:border-primary/40 transition-colors">
        <div className="relative aspect-[16/11] overflow-hidden bg-[var(--color-surface-hover)]">
          {img ? (
            <Image
              src={img.url}
              alt={img.alt ?? `${property.title} - ${property.propertyType}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : property.video ? (
            <video
              src={property.video}
              muted
              autoPlay
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 image-placeholder" />
          )}
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-bg/80 text-xs font-medium text-[var(--color-text)] capitalize">
            {property.propertyType}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-primary/90 text-bg text-xs font-medium capitalize">
            {property.listingType === 'rent' ? 'Sewa' : 'Dijual'}
          </span>
        </div>
        <div className="p-4">
          <p className="text-lg font-heading font-semibold text-[var(--color-text)] line-clamp-2 group-hover:text-primary transition-colors">
            {property.title}
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">{property.address}</p>
          <p className="text-primary font-semibold mt-2">{priceStr}</p>
          <ul className="flex flex-wrap gap-3 mt-3 text-sm text-[var(--color-text-muted)]">
            {property.bedrooms > 0 && <li>{property.bedrooms} KT</li>}
            <li>{property.bathrooms} KM</li>
            {(property.landSize ?? property.buildingSize) != null && (
              <li>{(property.landSize ?? property.buildingSize)} m²</li>
            )}
          </ul>
          {property.agent && (
            <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex items-center gap-2">
              {property.agent.image ? (
                <Image
                  src={property.agent.image}
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-full object-cover"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-primary/30" />
              )}
              <span className="text-xs text-[var(--color-text-muted)]">{property.agent.name}</span>
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}
