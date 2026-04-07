'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const listingTypes = [
  { value: 'buy', label: 'Beli' },
  { value: 'rent', label: 'Sewa' },
];

const propertyTypes = [
  { value: '', label: 'Semua Tipe' },
  { value: 'rumah', label: 'Rumah' },
  { value: 'apartemen', label: 'Apartemen' },
  { value: 'villa', label: 'Villa' },
  { value: 'ruko', label: 'Ruko' },
];

const locations = [
  'BSD City',
  'Alam Sutera',
  'Pondok Aren',
  'Ciputat',
  'Lippo Karawaci',
  'Bintaro',
  'Jakarta Selatan',
];

export function HeroSearch() {
  const router = useRouter();
  const [listingType, setListingType] = useState<'buy' | 'rent'>('buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (propertyType) params.set('type', propertyType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    params.set('listingType', listingType);
    router.push(`/properti?${params.toString()}`);
  };

  return (
    <motion.form
      onSubmit={handleSearch}
      className="w-full max-w-4xl mx-auto bg-[var(--color-bg-soft)]/95 backdrop-blur border border-[var(--color-border)] rounded-2xl p-4 sm:p-6 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {listingTypes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setListingType(value as 'buy' | 'rent')}
            className={`px-4 py-2 rounded-card text-sm font-medium transition-colors ${
              listingType === value
                ? 'bg-primary text-bg'
                : 'bg-surface text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div>
          <label htmlFor="hero-location" className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
            Lokasi
          </label>
          <select
            id="hero-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">Pilih lokasi</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hero-type" className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
            Tipe Properti
          </label>
          <select
            id="hero-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full px-4 py-3 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {propertyTypes.map(({ value, label }) => (
              <option key={value || 'all'} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hero-min" className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
            Harga Min (Rp)
          </label>
          <input
            id="hero-min"
            type="text"
            placeholder="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full px-4 py-3 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label htmlFor="hero-max" className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">
            Harga Max (Rp)
          </label>
          <input
            id="hero-max"
            type="text"
            placeholder="Tanpa batas"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-4 py-3 rounded-card bg-surface border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3 rounded-card bg-primary text-bg font-semibold hover:opacity-95 hover:shadow-lg hover:shadow-primary/25 transition-all"
        >
          Cari Properti
        </button>
      </div>
    </motion.form>
  );
}
