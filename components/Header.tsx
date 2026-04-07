'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchBar } from '@/components/SearchBar';

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/properti', label: 'Properti' },
  { href: '/agents', label: 'Agen' },
  { href: '/tentang', label: 'Tentang' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header
      className="sticky top-0 z-50 w-full bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)]"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-18">
        <Link
          href="/"
          className="flex items-center gap-3 text-[var(--color-text)] hover:opacity-90 transition-opacity"
          aria-label="Rumah Impian Tangerang Selatan - Beranda"
        >
          <span className="relative flex-shrink-0 w-[100px] h-12 md:w-[120px] md:h-14">
            <Image
              src="/profile/company-logo.png"
              alt="Rumah Impian Tangerang Selatan - The View Aesthetic The Noble American Modern company logo"
              fill
              className="object-contain object-left"
              sizes="(max-width: 768px) 100px, 120px"
              priority
            />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-heading font-bold text-base md:text-lg text-[var(--color-text)]">
              Rumah Impian
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Tangerang Selatan
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <SearchBar />
        <nav className="flex items-center gap-8" aria-label="Navigasi utama">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              } ${pathname === href ? 'relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        </div>

        <Link
          href="/agents"
          className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-card bg-primary text-bg font-semibold text-sm hover:opacity-95 hover:shadow-lg hover:shadow-primary/25 transition-all"
        >
          Hubungi Kami
        </Link>

        <button
          type="button"
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8 p-0 border-0 bg-transparent cursor-pointer"
          aria-label="Buka menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span
            className={`block h-0.5 bg-[var(--color-text)] rounded transition-transform ${
              mobileOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span className={`block h-0.5 bg-[var(--color-text)] rounded ${mobileOpen ? 'opacity-0' : ''}`} />
          <span
            className={`block h-0.5 bg-[var(--color-text)] rounded transition-transform ${
              mobileOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="md:hidden absolute top-full left-0 right-0 bg-[var(--color-bg-soft)] border-b border-[var(--color-border)] py-4 px-4 flex flex-col gap-1"
            aria-label="Menu mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`block py-3 px-4 rounded-card font-medium ${
                  pathname === href ? 'bg-surface text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/agents"
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-card bg-primary text-bg font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              Hubungi Kami
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="overflow-hidden border-t border-[var(--color-border)] bg-surface py-1">
        <div className="flex gap-8 animate-marquee w-max">
          {['Bintaro', 'BSD', 'Alam Sutera', 'Ciputat', 'Pondok Aren', 'Lippo Karawaci', 'Serpong', 'Gading Serpong', 'Tangerang Selatan'].map(
            (loc) => (
              <span key={loc} className="text-sm font-medium text-[var(--color-text-muted)] whitespace-nowrap">
                {loc}
              </span>
            )
          )}
          {['Bintaro', 'BSD', 'Alam Sutera', 'Ciputat', 'Pondok Aren', 'Lippo Karawaci', 'Serpong', 'Gading Serpong', 'Tangerang Selatan'].map(
            (loc) => (
              <span key={`${loc}-2`} className="text-sm font-medium text-[var(--color-text-muted)] whitespace-nowrap">
                {loc}
              </span>
            )
          )}
        </div>
      </div>
    </motion.header>
  );
}
