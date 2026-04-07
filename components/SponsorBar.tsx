'use client';

import Image from 'next/image';

const partners = [
  { name: 'BNI', src: '/sponsors/bni.png' },
  { name: 'BCA', src: '/sponsors/bca.png' },
  { name: 'Mandiri', src: '/sponsors/mandiri.png' },
  { name: 'Sinar Mas Land', src: '/sponsors/sinarmasland.png' },
  { name: 'Jaya Property', src: '/sponsors/jayarealproperty.png' },
  { name: 'Summarecon', src: '/sponsors/summarecon.png' },
];

export function SponsorBar() {
  return (
    <section
      className="py-16 bg-[#E3F4FF] border-y border-[#B3D9F2]"
      aria-label="Partner and sponsor logos"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center rounded-xl p-6 min-w-[240px] min-h-[140px] bg-white/60 border border-[#B3D9F2]"
            >
              <Image
                src={partner.src}
                alt={`${partner.name} Partner`}
                width={240}
                height={120}
                className="object-contain max-w-full w-auto h-auto"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
