'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyCard } from '@/components/PropertyCard';
import { getStaticPropertiesFiltered, staticCities, staticDistricts } from '@/lib/data-static';

const PROPERTY_TYPES = [
  { value: '', label: 'Semua Tipe' },
  { value: 'rumah', label: 'Rumah' },
  { value: 'apartemen', label: 'Apartemen' },
  { value: 'villa', label: 'Villa' },
  { value: 'ruko', label: 'Ruko' },
];

type Props = { defaultCity?: string; defaultDistrict?: string };

export function PropertyListingsClient({ defaultCity, defaultDistrict }: Props = {}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [view, setView] = useState<'grid' | 'map'>('grid');

  const params = useMemo(
    () => ({
      location: searchParams.get('location') ?? defaultCity ?? undefined,
      district: searchParams.get('district') ?? defaultDistrict ?? undefined,
      type: searchParams.get('type') ?? undefined,
      listingType: searchParams.get('listingType') ?? undefined,
      minPrice: searchParams.get('minPrice') ?? undefined,
      maxPrice: searchParams.get('maxPrice') ?? undefined,
      bedrooms: searchParams.get('bedrooms') ?? undefined,
      bathrooms: searchParams.get('bathrooms') ?? undefined,
      minLandSize: searchParams.get('minLandSize') ?? undefined,
      page: Math.max(1, parseInt(searchParams.get('page') ?? '1', 10)),
      limit: 12,
    }),
    [searchParams, defaultCity, defaultDistrict]
  );

  const pageQuery = (newPage: number) => {
    const n = new URLSearchParams(searchParams.toString());
    n.set('page', String(newPage));
    return `${pathname}?${n.toString()}`;
  };

  const { items, total, page, totalPages } = useMemo(
    () => getStaticPropertiesFiltered(params),
    [params]
  );

  const applyFilter = (key: string, value: string | number) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value === '' || value === undefined) next.delete(key);
    else next.set(key, String(value));
    next.delete('page');
    router.push(pathname + `?${next.toString()}`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters sidebar */}
      <aside className="lg:w-64 flex-shrink-0">
        <div className="sticky top-24 space-y-6 p-4 rounded-card bg-surface border border-[var(--color-border)]">
          <h3 className="font-heading font-semibold text-[var(--color-text)]">Filter</h3>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Lokasi (Kota)</label>
            <select
              defaultValue={params.location ?? ''}
              onChange={(e) => applyFilter('location', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            >
              <option value="">Semua</option>
              {staticCities.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Kecamatan</label>
            <select
              defaultValue={searchParams.get('district') ?? ''}
              onChange={(e) => applyFilter('district', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            >
              <option value="">Semua</option>
              {staticDistricts.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Tipe</label>
            <select
              defaultValue={params.type ?? ''}
              onChange={(e) => applyFilter('type', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value || 'all'} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Harga Min (Rp)</label>
            <input
              type="text"
              placeholder="0"
              defaultValue={params.minPrice ?? ''}
              onBlur={(e) => {
                const v = e.target.value;
                if (v) applyFilter('minPrice', v);
              }}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Harga Max (Rp)</label>
            <input
              type="text"
              placeholder="Tanpa batas"
              defaultValue={params.maxPrice ?? ''}
              onBlur={(e) => {
                const v = e.target.value;
                if (v) applyFilter('maxPrice', v);
              }}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Kamar tidur</label>
            <select
              defaultValue={params.bedrooms ?? ''}
              onChange={(e) => applyFilter('bedrooms', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            >
              <option value="">Semua</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>≥ {n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Kamar mandi</label>
            <select
              defaultValue={params.bathrooms ?? ''}
              onChange={(e) => applyFilter('bathrooms', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            >
              <option value="">Semua</option>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>≥ {n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">Luas tanah min (m²)</label>
            <input
              type="number"
              placeholder="0"
              defaultValue={params.minLandSize ?? ''}
              onBlur={(e) => {
                const v = e.target.value;
                if (v) applyFilter('minLandSize', v);
              }}
              className="w-full px-3 py-2 rounded-lg bg-bg border border-[var(--color-border)] text-[var(--color-text)] text-sm"
            />
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[var(--color-text-muted)]">
            Menampilkan {items.length} dari {total} properti
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                view === 'grid' ? 'bg-primary text-bg' : 'bg-surface text-[var(--color-text-muted)]'
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView('map')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                view === 'map' ? 'bg-primary text-bg' : 'bg-surface text-[var(--color-text-muted)]'
              }`}
            >
              Peta
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {items.length === 0 ? (
                <div className="col-span-full py-16 text-center text-[var(--color-text-muted)]">
                  Tidak ada properti yang sesuai filter. Coba ubah kriteria.
                </div>
              ) : (
                items.map((property, i) => (
                  <PropertyCard key={property.id} property={property} index={i} />
                ))
              )}
            </motion.div>
          ) : (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-card-lg overflow-hidden bg-surface border border-[var(--color-border)] aspect-[4/3] min-h-[400px]"
            >
              <iframe
                title="Peta lokasi properti"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6666666666665!2d106.6528!3d-6.3022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDgnNyJTIDEwNsKwMzknMTAnMCJF!5e0!3m2!1sen!2sid!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[400px]"
              />
              <p className="p-3 text-sm text-[var(--color-text-muted)] text-center">
                Peta menunjukkan area Tangerang Selatan. Pilih properti di daftar untuk melihat lokasi.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        {totalPages > 1 && view === 'grid' && (
          <nav className="mt-10 flex justify-center gap-2" aria-label="Pagination">
            {page > 1 && (
              <a
                href={pageQuery(page - 1)}
                className="px-4 py-2 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] hover:border-primary/50 transition-colors"
              >
                Sebelumnya
              </a>
            )}
            <span className="px-4 py-2 text-[var(--color-text-muted)]">
              Halaman {page} dari {totalPages}
            </span>
            {page < totalPages && (
              <a
                href={pageQuery(page + 1)}
                className="px-4 py-2 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] hover:border-primary/50 transition-colors"
              >
                Selanjutnya
              </a>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}