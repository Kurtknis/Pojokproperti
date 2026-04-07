'use client';

import { useEffect, useRef, useState } from 'react';

const REVIEWS = [
  { name: 'julius ade', stars: 5, text: 'Cukup baik', date: '13 Apr 2023', initial: 'J' },
  { name: 'Irfaan Saifullah', stars: 5, text: 'Cukup baik', date: '03 Mar 2023', initial: 'I' },
  {
    name: 'Oya Warouw',
    stars: 5,
    text: 'Kantor Agent Property terbaik di Indonesia dan sangat berpengalaman, dimana agent²nya sangat membantu disaat kita mencari property yang di butuhkan. Toppp…',
    date: '11 Jan 2023',
    initial: 'O',
  },
  {
    name: 'Budi Santoso',
    stars: 5,
    text: 'Pelayanan sangat profesional dan ramah. Sangat membantu dalam proses pembelian rumah pertama saya.',
    date: '20 Feb 2023',
    initial: 'B',
  },
  {
    name: 'Dewi Rahayu',
    stars: 5,
    text: 'Rekomendasi terbaik! Agen nya sabar dan sangat informatif.',
    date: '05 Dec 2022',
    initial: 'D',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-sm text-[var(--color-accent)]" aria-label={`${count} dari 5 bintang`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden className={i < count ? 'opacity-100' : 'opacity-25'}>
          ★
        </span>
      ))}
    </span>
  );
}

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      // ✅ Background section sekarang putih, border top tetap tipis
      className="py-16 md:py-24 px-4 bg-white border-t border-gray-100"
      aria-label="Ulasan pelanggan"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2 text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          Ulasan Pelanggan
        </h2>
        <p
          className="text-center text-[var(--color-text)] max-w-2xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
          }}
        >
          Testimoni asli dari pelanggan yang dibantu mencari rumah, apartemen, dan investasi properti.
        </p>
        <div
          className="h-0.5 w-24 mx-auto bg-primary rounded-full mt-3 mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'center',
            transition: 'opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s',
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <article
              key={`${r.name}-${r.date}`}
              // ✅ Card tetap sky blue (#E3F4FF) dengan border biru muda
              className="rounded-card-lg bg-[#E3F4FF] border border-[#B3D9F2] p-6"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(18px)',
                transition: `opacity 0.5s ease ${0.06 * i}s, transform 0.5s ease ${0.06 * i}s`,
              }}
            >
              <header className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)] font-heading font-bold text-base shrink-0"
                    aria-hidden
                  >
                    {r.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--color-text)] capitalize truncate">{r.name}</p>
                    <Stars count={r.stars} />
                  </div>
                </div>
                <span className="text-xs font-semibold text-[var(--color-text)] bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/20 px-2 py-1 rounded-md shrink-0">
                  Google
                </span>
              </header>

              <p className="mt-4 text-[15px] text-[var(--color-text)] leading-relaxed">
                {r.text}
              </p>
              <p className="mt-4 text-xs text-[var(--color-text)]">{r.date}</p>
            </article>
          ))}
        </div>

        <div
          className="text-center mt-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.5s ease 0.3s, transform 0.5s ease 0.3s',
          }}
        >
          <button
            type="button"
            className="inline-flex items-center justify-center px-6 py-3 rounded-card bg-primary text-[var(--color-on-primary)] font-semibold hover:opacity-95 transition-opacity"
          >
            Berikan Testimoni Anda
          </button>
        </div>
      </div>
    </section>
  );
}