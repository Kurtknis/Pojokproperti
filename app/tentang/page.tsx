import { Metadata } from 'next';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: `Tentang ${SITE_NAME}. Tim agen properti profesional melayani BSD, Alam Sutera, Ciputat, Pondok Aren.`,
  openGraph: {
    title: `Tentang Kami | ${SITE_NAME}`,
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-6">
          Tentang Kami
        </h1>
        <p className="text-[var(--color-text-muted)] leading-relaxed mb-8">
          Rumah Impian Tangerang Selatan adalah mitra terpercaya Anda dalam mencari properti impian—rumah, apartemen, atau investasi—di kawasan Tangerang Selatan dan sekitarnya seperti BSD, Alam Sutera, Bintaro, Ciputat, dan Pondok Aren.
        </p>
        <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] mt-10 mb-4">
          Mengapa Memilih Kami
        </h2>
        <ul className="space-y-4 text-[var(--color-text-muted)]">
          <li><strong className="text-[var(--color-text)]">Properti terkurasi</strong> — Setiap listing diverifikasi untuk kualitas dan legalitas.</li>
          <li><strong className="text-[var(--color-text)]">Agen berpengalaman</strong> — Tim profesional dari pencarian hingga proses jual-beli.</li>
          <li><strong className="text-[var(--color-text)]">Wilayah fokus</strong> — Spesialis Tangerang Selatan dan area strategis.</li>
        </ul>
        <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] mt-10 mb-4">
          Nilai-nilai Kami
        </h2>
        <p className="text-[var(--color-text-muted)] leading-relaxed">
          Integritas, transparansi, dan komitmen kepada klien menjadi fondasi layanan kami. Kami berkomitmen membantu Anda menemukan properti yang tepat dengan proses yang aman dan jelas.
        </p>
      </div>
    </div>
  );
}
