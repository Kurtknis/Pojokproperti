import Link from 'next/link';

const locations = [
  { name: 'BSD', href: '/properties/bsd-city' },
  { name: 'Alam Sutera', href: '/properties/alam-sutera' },
  { name: 'Bintaro', href: '/properties/bintaro' },
  { name: 'Pondok Indah', href: '/properties/pondok-indah' },
  { name: 'Jakarta Selatan', href: '/properties/jakarta-selatan' },
];

const types = [
  { name: 'Rumah', href: '/properti?type=rumah' },
  { name: 'Apartemen', href: '/properti?type=apartemen' },
  { name: 'Villa', href: '/properti?type=villa' },
  { name: 'Ruko', href: '/properti?type=ruko' },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-soft)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link href="/" className="inline-block font-heading font-bold text-xl text-[var(--color-text)] mb-4">
              Rumah Impian
            </Link>
            <p className="text-sm text-[var(--color-text-muted)] max-w-xs">
              Agen properti terpercaya di Tangerang Selatan. Cari rumah, apartemen, dan investasi dengan layanan profesional.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-[var(--color-text)] mb-4">Lokasi Populer</h3>
            <ul className="space-y-2">
              {locations.map(({ name, href }) => (
                <li key={name}>
                  <Link href={href} className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-[var(--color-text)] mb-4">Tipe Properti</h3>
            <ul className="space-y-2">
              {types.map(({ name, href }) => (
                <li key={name}>
                  <Link href={href} className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-[var(--color-text)] mb-4">Tautan</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/properti" className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                  Semua Properti
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                  Agen Kami
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} Rumah Impian Tangerang Selatan. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/sitemap.xml" className="text-sm text-[var(--color-text-muted)] hover:text-primary transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
