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
      className="sticky top-0 z-50 w-full bg-[var(--color-primary)] border-b border-[var(--color-border)] shadow-[0_18px_50px_-28px_rgba(14,110,207,0.25)]"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-18">
        <Link
          href="/"
          className="flex items-center gap-3 text-bg hover:opacity-90 transition-opacity"
          aria-label="Pojokproperti - Beranda"
        >
          <span className="relative flex-shrink-0 h-16 w-16 overflow-hidden rounded-full border border-white/20 bg-white/90 shadow-lg shadow-sky-400/20">
            <Image
              src="/profile/logo/logoprofile.png"
              alt="Pojokproperti logo"
              fill
              className="object-contain"
              sizes="64px"
              priority
            />
          </span>
          <span className="font-heading font-semibold text-2xl md:text-4xl text-bg tracking-tight">
            Pojokproperti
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
                pathname === href
                  ? 'text-bg'
                  : 'text-bg/80 hover:text-bg'
              } ${pathname === href ? 'relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-bg after:rounded' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        </div>

        <Link
          href="/agents"
          className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-card bg-bg text-[var(--color-primary)] font-semibold text-sm hover:opacity-95 hover:shadow-lg hover:shadow-[rgba(45,142,252,0.22)] transition-all"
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
            className={`block h-0.5 bg-bg rounded transition-transform ${
              mobileOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span className={`block h-0.5 bg-bg rounded ${mobileOpen ? 'opacity-0' : ''}`} />
          <span
            className={`block h-0.5 bg-bg rounded transition-transform ${
              mobileOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="md:hidden absolute top-full left-0 right-0 bg-[var(--color-primary)] border-b border-[var(--color-border)] py-4 px-4 flex flex-col gap-1"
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
                  pathname === href ? 'bg-bg text-[var(--color-primary)]' : 'text-bg/90 hover:text-bg'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/agents"
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-card bg-bg text-[var(--color-primary)] font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              Hubungi Kami
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
