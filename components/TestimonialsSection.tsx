'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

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

function GoogleBadge() {
  return (
    <div
      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#4285f4] font-bold text-sm shadow"
      aria-hidden
    >
      G
    </div>
  );
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);

  const maxIndex = Math.max(0, REVIEWS.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((i) => Math.min(i, maxIndex));
  }, [visibleCount, maxIndex]);

  const go = useCallback(
    (dir: number) => {
      setCurrentIndex((i) => Math.max(0, Math.min(maxIndex, i + dir)));
    },
    [maxIndex]
  );

  useEffect(() => {
    const mq = (n: number) => window.matchMedia(`(min-width: ${n}px)`);
    const update = () => {
      if (mq(1024).matches) setVisibleCount(3);
      else if (mq(768).matches) setVisibleCount(2);
      else setVisibleCount(1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!isPaused && maxIndex >= 0) {
      const t = setInterval(() => {
        setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1));
      }, 4000);
      return () => clearInterval(t);
    }
  }, [isPaused, maxIndex]);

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

  const translatePercent = currentIndex * 20;

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 px-4 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)]"
      aria-label="Testimonials"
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
          What Our Customers Say?
        </h2>
        <div
          className="h-0.5 w-24 mx-auto bg-primary rounded-full mt-3 mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'center',
            transition: 'opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s',
          }}
        />

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex w-[500%] md:w-[250%] lg:w-[166.667%] transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${translatePercent}%)` }}
            >
              {REVIEWS.map((r, i) => (
                <div
                  key={i}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-2 md:px-3"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                    transition: `opacity 0.5s ease ${0.1 * i}s, transform 0.5s ease ${0.1 * i}s`,
                  }}
                >
                  <div className="h-full rounded-card-lg bg-surface border border-[var(--color-border)] p-5 md:p-6 relative">
                    <GoogleBadge />
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center text-primary font-heading font-bold text-sm shrink-0"
                        aria-hidden
                      >
                        {r.initial}
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--color-text)] capitalize">{r.name}</p>
                        <div className="flex gap-0.5 text-accent text-sm" aria-label={`${r.stars} bintang`}>
                          {'★'.repeat(r.stars)}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-4">
                      {r.text}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-3">{r.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:translate-x-0 w-10 h-10 rounded-full border-2 border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-text)] flex items-center justify-center hover:border-primary hover:text-primary transition-colors z-10"
            aria-label="Previous testimonial"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:-translate-x-0 w-10 h-10 rounded-full border-2 border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-text)] flex items-center justify-center hover:border-primary hover:text-primary transition-colors z-10"
            aria-label="Next testimonial"
          >
            ›
          </button>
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
            className="inline-flex items-center justify-center px-6 py-3 rounded-card bg-primary text-bg font-semibold hover:scale-105 transition-transform duration-200"
          >
            Berikan Testimoni Anda
          </button>
        </div>
      </div>
    </section>
  );
}
