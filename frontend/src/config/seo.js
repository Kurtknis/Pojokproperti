/**
 * SEO config: default meta and per-route titles/descriptions.
 * Update siteUrl when deploying to production.
 */
export const siteUrl = typeof window !== 'undefined'
  ? window.location.origin
  : 'https://rumahimpian-tangsel.example.com';

export const siteName = 'Rumah Impian Tangerang Selatan';
export const defaultTitle = 'Rumah Impian Tangerang Selatan | Properti & Agen';
export const defaultDescription = 'Agen properti terpercaya di Tangerang Selatan. Cari rumah, apartemen, dan investasi di BSD, Alam Sutera, Bintaro. Konsultasi gratis.';

export const routeMeta = {
  '/': {
    title: defaultTitle,
    description: defaultDescription,
  },
  '/tentang': {
    title: `Tentang Kami | ${siteName}`,
    description: 'Tentang Rumah Impian Tangerang Selatan. Tim agen properti profesional melayani BSD, Alam Sutera, Ciputat, Pondok Aren.',
  },
  '/properti': {
    title: `Daftar Properti | ${siteName}`,
    description: 'Daftar properti terkurasi di Tangerang Selatan: rumah, apartemen, ruko. BSD, Alam Sutera, Bintaro, Lippo Karawaci.',
  },
  '/agen': {
    title: `Agen Kami | ${siteName}`,
    description: 'Tim agen properti Rumah Impian siap membantu cari rumah impian Anda di Tangerang Selatan. Hubungi via WhatsApp atau email.',
  },
};

export function getMetaForPath(pathname) {
  const exact = routeMeta[pathname];
  if (exact) return exact;
  return { title: defaultTitle, description: defaultDescription };
}
