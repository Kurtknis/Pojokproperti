'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useMemo, useState, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyCard } from '@/components/PropertyCard';
import { getStaticPropertiesFiltered, staticCities, staticDistricts } from '@/lib/data-static';

// Types
type ViewMode = 'grid' | 'map';
type FilterParams = {
  location?: string;
  district?: string;
  type?: string;
  listingType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  minLandSize?: string;
  page: number;
  limit: number;
};

// Constants
const PROPERTY_TYPES = [
  { value: '', label: 'Semua Tipe' },
  { value: 'rumah', label: 'Rumah' },
  { value: 'apartemen', label: 'Apartemen' },
  { value: 'villa', label: 'Villa' },
  { value: 'ruko', label: 'Ruko' },
  { value: 'tanah', label: 'Tanah' },
] as const;

const BEDROOM_OPTIONS = [1, 2, 3, 4, 5] as const;
const BATHROOM_OPTIONS = [1, 2, 3, 4] as const;

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
  exit: { opacity: 0 },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
  },
};

interface PropertyListingsClientProps {
  defaultCity?: string;
  defaultDistrict?: string;
}

// Loading Skeleton Component
function PropertyGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse"
        >
          <div className="aspect-[4/3] bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="h-5 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="flex gap-2">
              <div className="h-4 bg-gray-200 rounded w-16" />
              <div className="h-4 bg-gray-200 rounded w-16" />
            </div>
            <div className="h-6 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Mobile Filter Sheet Component
function MobileFilterSheet({ 
  isOpen, 
  onClose, 
  children 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
            aria-hidden="true"
          />
          
          {/* Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 lg:hidden overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Filter Properti</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Tutup filter"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Filter Content Component (shared between desktop and mobile)
function FilterContent({ 
  params, 
  searchParams, 
  onFilterChange 
}: { 
  params: FilterParams;
  searchParams: URLSearchParams;
  onFilterChange: (key: string, value: string | number) => void;
}) {
  return (
    <div className="space-y-5">
      {/* Location Filter */}
      <div>
        <label 
          htmlFor="location-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Lokasi (Kota)
        </label>
        <select
          id="location-filter"
          defaultValue={params.location ?? ''}
          onChange={(e) => onFilterChange('location', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        >
          <option value="">Semua Kota</option>
          {staticCities.map((city) => (
            <option key={city.id} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {/* District Filter */}
      <div>
        <label 
          htmlFor="district-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Kecamatan
        </label>
        <select
          id="district-filter"
          defaultValue={searchParams.get('district') ?? ''}
          onChange={(e) => onFilterChange('district', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        >
          <option value="">Semua Kecamatan</option>
          {staticDistricts.map((district) => (
            <option key={district.id} value={district.name}>
              {district.name}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type Filter */}
      <div>
        <label 
          htmlFor="type-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Tipe Properti
        </label>
        <select
          id="type-filter"
          defaultValue={params.type ?? ''}
          onChange={(e) => onFilterChange('type', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        >
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value || 'all'} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Rentang Harga (Rp)
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <input
              type="number"
              placeholder="Min"
              defaultValue={params.minPrice ?? ''}
              onBlur={(e) => onFilterChange('minPrice', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Max"
              defaultValue={params.maxPrice ?? ''}
              onBlur={(e) => onFilterChange('maxPrice', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label 
          htmlFor="bedrooms-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Kamar Tidur
        </label>
        <select
          id="bedrooms-filter"
          defaultValue={params.bedrooms ?? ''}
          onChange={(e) => onFilterChange('bedrooms', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        >
          <option value="">Semua</option>
          {BEDROOM_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}+ Kamar
            </option>
          ))}
        </select>
      </div>

      {/* Bathrooms */}
      <div>
        <label 
          htmlFor="bathrooms-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Kamar Mandi
        </label>
        <select
          id="bathrooms-filter"
          defaultValue={params.bathrooms ?? ''}
          onChange={(e) => onFilterChange('bathrooms', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        >
          <option value="">Semua</option>
          {BATHROOM_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}+ Kamar
            </option>
          ))}
        </select>
      </div>

      {/* Land Size */}
      <div>
        <label 
          htmlFor="landsize-filter"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Luas Tanah Min (m²)
        </label>
        <input
          id="landsize-filter"
          type="number"
          placeholder="Contoh: 100"
          defaultValue={params.minLandSize ?? ''}
          onBlur={(e) => onFilterChange('minLandSize', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Reset Filters */}
      <button
        onClick={() => {
          const keys = ['location', 'district', 'type', 'minPrice', 'maxPrice', 'bedrooms', 'bathrooms', 'minLandSize'];
          keys.forEach(key => onFilterChange(key, ''));
        }}
        className="w-full py-2.5 text-sm font-medium text-violet-600 hover:text-violet-700 hover:bg-violet-50 rounded-xl transition-colors"
      >
        Reset Filter
      </button>
    </div>
  );
}

// Main Component
export function PropertyListingsClient({ 
  defaultCity, 
  defaultDistrict 
}: PropertyListingsClientProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  
  const [view, setView] = useState<ViewMode>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Memoized filter params
  const params = useMemo<FilterParams>(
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

  // Filtered data
  const { items, total, page, totalPages } = useMemo(
    () => getStaticPropertiesFiltered(params),
    [params]
  );

  // Generate page query URL
  const pageQuery = useCallback((newPage: number) => {
    const n = new URLSearchParams(searchParams.toString());
    n.set('page', String(newPage));
    return `${pathname}?${n.toString()}`;
  }, [searchParams, pathname]);

  // Apply filter with loading state
  const applyFilter = useCallback((key: string, value: string | number) => {
    setIsLoading(true);
    const next = new URLSearchParams(searchParams.toString());
    
    if (value === '' || value === undefined || value === 0) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    
    // Reset page when filter changes
    if (key !== 'page') {
      next.delete('page');
    }
    
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
    
    // Close mobile filter after applying
    if (key !== 'page') {
      setIsMobileFilterOpen(false);
    }
    
    // Simulate loading for better UX
    setTimeout(() => setIsLoading(false), 300);
  }, [searchParams, pathname, router]);

  // Active filters count for badge
  const activeFiltersCount = useMemo(() => {
    const filterKeys = ['location', 'district', 'type', 'minPrice', 'maxPrice', 'bedrooms', 'bathrooms', 'minLandSize'];
    return filterKeys.filter(key => searchParams.get(key)).length;
  }, [searchParams]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-72 xl:w-80 flex-shrink-0">
        <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filter Pencarian
          </h2>
          
          <FilterContent 
            params={params} 
            searchParams={searchParams} 
            onFilterChange={applyFilter} 
          />
        </div>
      </aside>

      {/* Mobile Filter Button & Sheet */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-200 text-gray-700 font-medium"
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filter Pencarian
          </span>
          {activeFiltersCount > 0 && (
            <span className="bg-violet-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>

        <MobileFilterSheet 
          isOpen={isMobileFilterOpen} 
          onClose={() => setIsMobileFilterOpen(false)}
        >
          <FilterContent 
            params={params} 
            searchParams={searchParams} 
            onFilterChange={applyFilter} 
          />
        </MobileFilterSheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600 text-sm">
            Menampilkan <span className="font-semibold text-gray-900">{items.length}</span> dari{' '}
            <span className="font-semibold text-gray-900">{total}</span> properti
            {isLoading && (
              <span className="ml-2 inline-flex items-center">
                <svg className="animate-spin h-4 w-4 text-violet-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </span>
            )}
          </p>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 mr-2">Tampilan:</span>
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'grid' 
                  ? 'bg-violet-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-pressed={view === 'grid'}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView('map')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'map' 
                  ? 'bg-violet-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-pressed={view === 'map'}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 7m0 13V7" />
              </svg>
              Peta
            </button>
          </div>
        </div>

        {/* Content Area */}
        <Suspense fallback={<PropertyGridSkeleton />}>
          <AnimatePresence mode="wait">
            {view === 'grid' ? (
              <motion.div
                key="grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
              >
                {items.length === 0 ? (
                  <motion.div 
                    variants={itemVariants}
                    className="col-span-full py-16 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Tidak ada properti ditemukan
                    </h3>
                    <p className="text-gray-600 max-w-md mx-auto">
                      Coba ubah filter pencarian Anda atau hapus beberapa kriteria untuk melihat lebih banyak hasil.
                    </p>
                    <button
                      onClick={() => {
                        const keys = ['location', 'district', 'type', 'minPrice', 'maxPrice', 'bedrooms', 'bathrooms', 'minLandSize'];
                        keys.forEach(key => applyFilter(key, ''));
                      }}
                      className="mt-4 px-6 py-2.5 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition-colors"
                    >
                      Reset Semua Filter
                    </button>
                  </motion.div>
                ) : (
                  items.map((property, index) => (
                    <motion.div key={property.id} variants={itemVariants}>
                      <PropertyCard property={property} index={index} />
                    </motion.div>
                  ))
                )}
              </motion.div>
            ) : (
              <motion.div
                key="map"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100"
              >
                <div className="aspect-[4/3] sm:aspect-[16/9] min-h-[400px] relative">
                  <iframe
                    title="Peta lokasi properti di Tangerang Selatan"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126829.123456789!2d106.6528!3d-6.3022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1234567890%3A0x1234567890abcdef!2sTangerang%20Selatan!5e0!3m2!1sid!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-sm text-gray-600 text-center flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Menampilkan area Tangerang Selatan. {items.length} properti tersedia di lokasi ini.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Suspense>

        {/* Pagination */}
        {totalPages > 1 && view === 'grid' && !isLoading && (
          <nav 
            className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4"
            aria-label="Navigasi halaman"
          >
            <p className="text-sm text-gray-600 order-2 sm:order-1">
              Halaman <span className="font-semibold text-gray-900">{page}</span> dari{' '}
              <span className="font-semibold text-gray-900">{totalPages}</span>
            </p>
            
            <div className="flex items-center gap-2 order-1 sm:order-2">
              <a
                href={pageQuery(page - 1)}
                onClick={(e) => {
                  if (page <= 1) e.preventDefault();
                }}
                className={`flex items-center gap-1 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  page <= 1
                    ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                    : 'border-gray-200 text-gray-700 hover:border-violet-300 hover:bg-violet-50'
                }`}
                aria-disabled={page <= 1}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Sebelumnya
              </a>

              {/* Page Numbers - Show max 5 pages */}
              <div className="hidden sm:flex items-center gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1;
                  const isActive = pageNum === page;
                  
                  return (
                    <a
                      key={pageNum}
                      href={pageQuery(pageNum)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-violet-600 text-white shadow-md'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {pageNum}
                    </a>
                  );
                })}
                {totalPages > 5 && (
                  <span className="px-2 text-gray-400">...</span>
                )}
              </div>

              <a
                href={pageQuery(page + 1)}
                onClick={(e) => {
                  if (page >= totalPages) e.preventDefault();
                }}
                className={`flex items-center gap-1 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  page >= totalPages
                    ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                    : 'border-gray-200 text-gray-700 hover:border-violet-300 hover:bg-violet-50'
                }`}
                aria-disabled={page >= totalPages}
              >
                Selanjutnya
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </nav>
        )}
      </main>
    </div>
  );
}