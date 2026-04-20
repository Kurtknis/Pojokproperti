'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type SearchResult = {
  properties: { id: string; title: string; slug: string; listingType: string; city?: { slug: string }; propertyType: string }[];
  agents: { name: string; slug: string }[];
  locations: { name: string; slug: string; citySlug: string }[];
};

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      setOpen(false);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`)
        .then((res) => res.json())
        .then((data: SearchResult) => {
          setResults(data);
          setOpen(true);
        })
        .finally(() => setLoading(false));
    }, 200);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (target.closest('[data-search-bar]')) return;
      setOpen(false);
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setOpen(false);
      router.push(`/properti?location=${encodeURIComponent(query.trim())}`);
      
    }
  };

  const hasResults =
    results &&
    (results.properties.length > 0 || results.agents.length > 0 || results.locations.length > 0);

  return (
    <div className="relative" data-search-bar>
      <form onSubmit={handleSubmit} className="hidden md:block">
        <input
          type="search"
          placeholder="Cari lokasi, properti..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length >= 2 && setOpen(true)}
          className="w-48 lg:w-56 px-3 py-2 rounded-lg bg-surface border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          aria-label="Cari properti atau lokasi"
        />
      </form>
      {open && query.trim().length >= 2 && (
        <div className="absolute top-full right-0 mt-1 w-80 max-h-96 overflow-y-auto rounded-card bg-surface border border-[var(--color-border)] shadow-xl z-50">
          {loading ? (
            <div className="p-4 text-sm text-[var(--color-text-muted)]">Memuat...</div>
          ) : hasResults ? (
            <div className="py-2">
              {results!.properties.length > 0 && (
                <div className="px-3 py-1">
                  <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
                    Properti
                  </p>
                  {results!.properties.slice(0, 4).map((p) => (
                    <Link
                      key={p.id}
                      href={`/${p.listingType}/${p.city?.slug ?? 'jakarta'}/${p.propertyType}/${p.slug}-${p.id}`}
                      className="block py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] px-2 rounded"
                      onClick={() => setOpen(false)}
                    >
                      {p.title}
                    </Link>
                  ))}
                </div>
              )}
              {results!.agents.length > 0 && (
                <div className="px-3 py-1 border-t border-[var(--color-border)]">
                  <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
                    Agen
                  </p>
                  {results!.agents.slice(0, 3).map((a) => (
                    <Link
                      key={a.slug}
                      href={`/agents/${a.slug}`}
                      className="block py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] px-2 rounded"
                      onClick={() => setOpen(false)}
                    >
                      {a.name}
                    </Link>
                  ))}
                </div>
              )}
              {results!.locations.length > 0 && (
                <div className="px-3 py-1 border-t border-[var(--color-border)]">
                  <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
                    Lokasi
                  </p>
                  {results!.locations.slice(0, 3).map((loc) => (
                    <Link
                      key={`${loc.citySlug}-${loc.slug}`}
                      href={loc.citySlug === loc.slug ? `/properties/${loc.citySlug}` : `/properties/${loc.citySlug}/${loc.slug}`}
                      className="block py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] px-2 rounded"
                      onClick={() => setOpen(false)}
                    >
                      {loc.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 text-sm text-[var(--color-text-muted)]">Tidak ada hasil.</div>
          )}
        </div>
      )}
    </div>
  );
}
