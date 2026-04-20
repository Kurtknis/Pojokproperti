'use client';

import Link from 'next/link';
import Image from 'next/image';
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
  video?: string | null;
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
      {/* Hero Section dengan Background Rumah Blue Sky */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Image Rumah dengan Blur */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://kimi-web-img.moonshot.cn/img/img.freepik.com/96e4919228b57732d575ebe8313451f0b4d393f7.jpg"
            alt="Modern house with blue sky"
            fill
            className="object-cover scale-105 blur-sm"
            priority
            quality={90}
          />
          {/* Blue Sky Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/40 via-blue-300/30 to-cyan-200/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-white/60" />
        </div>

        {/* Floating Decorative Elements */}
        <motion.div 
          className="absolute top-20 left-10 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-32 right-20 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-32 h-32 bg-white/40 rounded-full blur-2xl"
          animate={{ 
            x: [0, 20, 0],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />

        {/* Cloud-like Elements */}
        <div className="absolute top-10 right-0 w-full h-32 bg-gradient-to-l from-white/40 to-transparent blur-xl" />
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-r from-white/60 to-transparent blur-2xl" />

        <div className="relative z-10 w-full max-w-6xl text-center">
          <div className="grid gap-8 items-center lg:grid-cols-1">
            <div className="max-w-4xl mx-auto">
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-blue-100 text-blue-600 text-sm font-semibold mb-8"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                Properti Tangerang Selatan & Sekitarnya
              </motion.div>

              <motion.h1
                className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gray-900 leading-tight drop-shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                Temukan{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent italic">
                  Rumah Impian
                </span>{' '}
                Anda
              </motion.h1>

              <motion.p
                className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-medium drop-shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Cari rumah, apartemen, atau investasi dengan layanan profesional dan terpercaya di kawasan premium Tangerang.
              </motion.p>

              {/* Stats Counter */}
              <motion.div 
                className="flex flex-wrap justify-center gap-6 mt-8 mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full shadow-sm border border-white/50">
                  <span className="text-2xl font-bold text-blue-600">500+</span>
                  <span className="text-sm text-gray-600">Properti</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full shadow-sm border border-white/50">
                  <span className="text-2xl font-bold text-blue-600">50+</span>
                  <span className="text-sm text-gray-600">Agen</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full shadow-sm border border-white/50">
                  <span className="text-2xl font-bold text-blue-600">1000+</span>
                  <span className="text-sm text-gray-600">Klien Puas</span>
                </div>
              </motion.div>

              <motion.div 
                className="mt-8 w-full max-w-4xl mx-auto bg-white/80 backdrop-blur-md p-2 rounded-3xl shadow-2xl border border-white/50"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <HeroSearch />
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div 
                className="mt-16 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="text-sm text-gray-600 font-medium">Jelajahi lebih banyak</span>
                <motion.div 
                  className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center pt-2"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <div className="w-1.5 h-3 bg-blue-500 rounded-full" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <SponsorBar />
      <TestimonialsSection />

      {/* Properti Unggulan dengan Background Soft */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-white to-blue-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <motion.span 
                className="text-blue-600 font-semibold text-sm uppercase tracking-wider"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Pilihan Terbaik
              </motion.span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Properti Unggulan
              </h2>
              <p className="mt-2 text-gray-600">Pilihan properti terkurasi untuk Anda</p>
            </div>
            <Link 
              href="/properti" 
              className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
            >
              Lihat semua 
              <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredForCards.slice(0, 6).map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Lokasi Populer dengan Gradient Card */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-blue-600 to-cyan-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">
              Lokasi Populer
            </h2>
            <p className="text-blue-100 text-lg">Jelajahi properti di kawasan favorit Tangerang Selatan</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {locations.map((loc, index) => (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={`/properties/${loc.citySlug}/${loc.slug}`}
                  className="block p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 text-center group"
                >
                  <span className="font-semibold text-white text-lg group-hover:text-cyan-200 transition-colors">{loc.name}</span>
                  <span className="block text-sm text-blue-200 mt-1">{loc.cityName}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agen Terpercaya */}
      <section className="py-16 md:py-24 px-4 bg-white" id="agen-kami">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <motion.span 
                className="text-blue-600 font-semibold text-sm uppercase tracking-wider"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Tim Profesional
              </motion.span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Agen Terpercaya
              </h2>
              <p className="mt-2 text-gray-600">Tim profesional siap membantu Anda</p>
            </div>
            <Link 
              href="/agents" 
              className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
            >
              Semua agen
              <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((agent, i) => (
              <AgentCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Listing Terbaru */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <motion.span 
                className="text-blue-600 font-semibold text-sm uppercase tracking-wider"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Update Terkini
              </motion.span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Listing Terbaru
              </h2>
              <p className="mt-2 text-gray-600">Properti baru ditambahkan minggu ini</p>
            </div>
            <Link 
              href="/properti" 
              className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
            >
              Lihat semua
              <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestForCards.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Wawasan Pasar - Feature Cards */}
      <section className="py-16 md:py-24 px-4 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-gray-600 text-lg">
              Tips dan tren properti di Tangerang Selatan, BSD, Alam Sutera, dan sekitarnya.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Properti Terkurasi
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Setiap listing kami diverifikasi untuk memastikan kualitas dan legalitas dokumen yang lengkap.
              </p>
            </motion.div>

            <motion.div 
              className="p-8 rounded-3xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center mb-6 group-hover:bg-cyan-600 transition-colors duration-300">
                <svg className="w-7 h-7 text-cyan-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Agen Berpengalaman
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Tim profesional siap membantu dari pencarian hingga proses jual-beli dan after sales.
              </p>
            </motion.div>

            <motion.div 
              className="p-8 rounded-3xl bg-gradient-to-br from-sky-50 to-white border border-sky-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors duration-300">
                <svg className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Wilayah Fokus
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Spesialis Tangerang Selatan: BSD, Alam Sutera, Ciputat, Gading Serpong dan sekitarnya.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-blue-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            className="font-heading text-3xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Siap menemukan properti impian?
          </motion.h2>
          <p className="mt-4 text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
            Hubungi agen kami untuk konsultasi gratis dan temukan properti terbaik sesuai kebutuhan Anda.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/agents"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-blue-900 font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Hubungi Agen Sekarang
            </Link>
            <Link
              href="/properti"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:border-white/50"
            >
              Lihat Semua Properti
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}