import { Suspense } from 'react';
import { Metadata } from 'next';
import { PropertyListingsClient } from '@/components/PropertyListingsClient';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

// Enhanced SEO Metadata dengan struktur yang lebih lengkap
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Daftar Properti | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`
  },
  description: `Temukan properti terkurasi di Tangerang Selatan: rumah, apartemen, villa, ruko. Area premium BSD City, Alam Sutera, Bintaro, Gading Serpong. Harga kompetitif dengan fasilitas lengkap.`,
  
  // Open Graph untuk social sharing
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/properti',
    siteName: SITE_NAME,
    title: `Daftar Properti Terlengkap | ${SITE_NAME}`,
    description: 'Cari rumah, apartemen, villa, dan ruko di Tangerang Selatan. Filter lokasi, harga, tipe properti, dan fasilitas.',
    images: [
      {
        url: '/images/og-properti.jpg',
        width: 1200,
        height: 630,
        alt: `Daftar Properti ${SITE_NAME}`,
      }
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: `Daftar Properti | ${SITE_NAME}`,
    description: 'Cari properti di BSD, Alam Sutera, Bintaro. Rumah, apartemen, villa terkurasi.',
    images: ['/images/og-properti.jpg'],
  },
  
  // Robots directives
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Canonical URL
  alternates: {
    canonical: '/properti',
  },
  
  // Keywords (meskipun kurang penting untuk Google, tetap berguna untuk search lain)
  keywords: [
    'properti tangerang selatan',
    'rumah dijual bsd',
    'apartemen alam sutera',
    'villa bintaro',
    'ruko gading serpong',
    'investasi properti',
    'agen properti tangerang'
  ],
};

// Loading Skeleton yang lebih detail dan mobile-optimized
function ListingsFallback() {
  return (
    <div 
      className="flex flex-col lg:flex-row gap-6 lg:gap-8"
      aria-label="Memuat daftar properti"
      role="status"
    >
      {/* Filter Sidebar Skeleton - Hidden di mobile, visible di lg */}
      <aside 
        className="hidden lg:block lg:w-72 xl:w-80 flex-shrink-0 space-y-4"
        aria-hidden="true"
      >
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
          <div className="h-10 bg-gray-200 rounded-lg w-full animate-pulse mt-4" />
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-2/3 animate-pulse" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 bg-gray-200 rounded w-full animate-pulse" />
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile Filter Bar Skeleton */}
      <div className="lg:hidden flex gap-3 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((i) => (
          <div 
            key={i} 
            className="h-10 w-32 bg-gray-200 rounded-full flex-shrink-0 animate-pulse" 
          />
        ))}
      </div>

      {/* Property Grid Skeleton */}
      <main className="flex-1 min-w-0">
        {/* Toolbar skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="h-5 bg-gray-200 rounded w-48 animate-pulse" />
          <div className="h-10 bg-gray-200 rounded-lg w-full sm:w-40 animate-pulse" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <article 
              key={i} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              {/* Image skeleton */}
              <div className="aspect-[4/3] bg-gray-200 animate-pulse relative">
                <div className="absolute top-3 left-3 h-6 w-20 bg-white/50 rounded-full" />
                <div className="absolute top-3 right-3 h-8 w-8 bg-white/50 rounded-full" />
              </div>
              
              {/* Content skeleton */}
              <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                </div>
                <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse mt-2" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-4 bg-gray-200 rounded w-20 animate-pulse" />
                  <div className="h-8 bg-gray-200 rounded-lg w-24 animate-pulse" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="flex justify-center gap-2 mt-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i} 
              className="h-10 w-10 bg-gray-200 rounded-lg animate-pulse" 
            />
          ))}
        </div>
      </main>
    </div>
  );
}

// Breadcrumb Component untuk SEO structure
function BreadcrumbSchema() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Daftar Properti',
        item: `${SITE_URL}/properti`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
    />
  );
}

// Main Page Component
export default function PropertiesPage() {
  return (
    <>
      {/* Schema.org markup untuk SEO */}
      <BreadcrumbSchema />
      
      {/* Skip to main content link untuk accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-lg"
      >
        Langsung ke konten utama
      </a>

      <div className="min-h-screen bg-gray-50/50">
        {/* Hero Section dengan background gradient */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
            {/* Breadcrumb navigation */}
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center space-x-2 text-sm text-gray-500">
                <li>
                  <a href="/" className="hover:text-violet-600 transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <i data-lucide="chevron-right" className="w-4 h-4" />
                </li>
                <li className="text-gray-900 font-medium" aria-current="page">
                  Daftar Properti
                </li>
              </ol>
            </nav>

            {/* Page Title dengan semantic markup */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
                Cari Properti <span className="text-violet-600">Tangerang Selatan</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                Temukan rumah, apartemen, villa, dan ruko di area premium 
                <span className="font-medium text-gray-900"> BSD City</span>, 
                <span className="font-medium text-gray-900"> Alam Sutera</span>, 
                <span className="font-medium text-gray-900"> Bintaro</span>, dan 
                <span className="font-medium text-gray-900"> Gading Serpong</span>.
              </p>
            </div>

            {/* Quick Stats - Mobile optimized */}
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { label: 'Rumah', count: '1,240+' },
                { label: 'Apartemen', count: '856+' },
                { label: 'Villa', count: '120+' },
                { label: 'Ruko', count: '340+' },
              ].map((stat) => (
                <div 
                  key={stat.label}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm"
                >
                  <span className="font-semibold text-gray-900">{stat.count}</span>
                  <span className="text-gray-600">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main 
          id="main-content" 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8"
          tabIndex={-1}
        >
          <Suspense 
            fallback={<ListingsFallback />}
            // Error boundary handling
            // Uncomment jika menggunakan error boundary: <ErrorBoundary fallback={<ErrorFallback />}>
          >
            <PropertyListingsClient />
          </Suspense>
        </main>

        {/* SEO Content Section - Rich content untuk ranking */}
        <section className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <article>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Mengapa Memilih Properti di Tangerang Selatan?
                </h2>
                <div className="prose prose-gray text-gray-600 space-y-4">
                  <p>
                    Tangerang Selatan menawarkan lokasi strategis dengan akses mudah ke Jakarta 
                    melalui berbagai jalur tol (Jakarta-Serpong, Jakarta-Tangerang). Area seperti 
                    <strong> BSD City</strong> dan <strong>Alam Sutera</strong> dikenal dengan 
                    fasilitas modern dan lingkungan yang nyaman.
                  </p>
                  <p>
                    Dengan perkembangan infrastruktur yang pesat, termasuk MRT dan LRT yang 
                    sedang dibangun, nilai investasi properti di Tangerang Selatan terus 
                    menunjukkan tren positif.
                  </p>
                </div>
              </article>
              
              <article>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Tips Memilih Properti yang Tepat
                </h2>
                <ul className="space-y-3 text-gray-600">
                  {[
                    'Tentukan budget dan lokasi prioritas (BSD, Alam Sutera, Bintaro)',
                    'Periksa akses transportasi dan fasilitas umum terdekat',
                    'Verifikasi legalitas dokumen properti (SHM, HGB, IMB)',
                    'Pertimbangkan potensi apresiasi nilai di masa depan',
                    'Kunjungi langsung untuk menilai kondisi lingkungan'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm font-semibold mt-0.5">
                        {index + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            {/* Area tags untuk SEO local */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Area Populer di Tangerang Selatan
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'BSD City', 'Alam Sutera', 'Bintaro', 'Gading Serpong', 
                  'Serpong', 'Ciputat', 'Pamulang', 'Jelupang', 'Lengkong Kulon',
                  'Ciledug', 'Parung Serab', 'Cireundeu'
                ].map((area) => (
                  <a
                    key={area}
                    href={`/properti?lokasi=${encodeURIComponent(area)}`}
                    className="px-4 py-2 bg-gray-100 hover:bg-violet-50 text-gray-700 hover:text-violet-700 rounded-full text-sm transition-colors"
                  >
                    Properti {area}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}