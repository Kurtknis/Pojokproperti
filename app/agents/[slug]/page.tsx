import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getStaticAgentBySlug, getStaticPropertiesForCards, staticAgency, staticAgents } from '@/lib/data-static';
import { PropertyCard } from '@/components/PropertyCard';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export async function generateStaticParams() {
  return staticAgents.map((agent) => ({ slug: agent.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = getStaticAgentBySlug(slug);
  if (!agent) return { title: 'Agen' };
  const title = `${agent.name} | Agen Properti | ${SITE_NAME}`;
  const description = agent.bio ?? `Hubungi ${agent.name}, ${agent.role ?? 'agen properti'} di ${SITE_NAME}.`;
  const url = `${SITE_URL}/agents/${slug}`;
  return {
    title: `${agent.name} | Agen Properti`,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'profile',
      images: agent.image ? [{ url: agent.image, alt: agent.name }] : undefined,
    },
    alternates: { canonical: url },
  };
}

export default async function AgentProfilePage({ params }: Props) {
  const { slug } = await params;
  const agent = getStaticAgentBySlug(slug);
  if (!agent) notFound();

  const allForCards = getStaticPropertiesForCards();
  const agentListings = allForCards.filter((p) => p.agentId === agent.id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: agent.name,
    description: agent.bio,
    image: agent.image,
    telephone: agent.phone,
    email: agent.email,
    jobTitle: agent.role,
    worksFor: agent.agencyId
      ? {
          '@type': 'RealEstateAgent',
          name: staticAgency.name,
          url: SITE_URL,
        }
      : undefined,
    ...(agent.rating != null && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: agent.rating,
        reviewCount: agent.reviewCount ?? 0,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <nav className="text-sm text-[var(--color-text-muted)] mb-8">
            <Link href="/" className="hover:text-primary">Beranda</Link>
            <span className="mx-2">/</span>
            <Link href="/agents" className="hover:text-primary">Agen</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-text)]">{agent.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <aside className="lg:col-span-1">
              <div className="sticky top-24 rounded-card-lg bg-surface border border-[var(--color-border)] overflow-hidden">
                <div className="relative w-full aspect-square max-w-sm mx-auto">
                  {agent.image ? (
                    <Image
                      src={agent.image}
                      alt={`${agent.name} - Agen properti`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-6xl font-heading font-bold text-primary/40">
                      {agent.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h1 className="font-heading text-2xl font-bold text-[var(--color-text)]">{agent.name}</h1>
                  {agent.role && (
                    <p className="text-primary font-medium mt-1">{agent.role}</p>
                  )}
                  {agent.rating != null && (
                    <p className="text-accent mt-2">
                      ★ {agent.rating} {agent.reviewCount != null && `(${agent.reviewCount} ulasan)`}
                    </p>
                  )}
                  {agent.bio && (
                    <p className="text-sm text-[var(--color-text-muted)] mt-4">{agent.bio}</p>
                  )}
                  {agent.officeAddress && (
                    <p className="text-sm text-[var(--color-text-muted)] mt-2">📍 {agent.officeAddress}</p>
                  )}
                  <div className="mt-6 flex flex-col gap-2">
                    {agent.whatsapp && (
                      <a
                        href={`https://wa.me/${agent.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-3 rounded-card bg-green-600 text-white font-medium text-sm hover:bg-green-700 transition-colors"
                      >
                        WhatsApp
                      </a>
                    )}
                    {agent.phone && (
                      <a
                        href={`tel:${agent.phone.replace(/\s/g, '')}`}
                        className="inline-flex items-center justify-center px-4 py-3 rounded-card border border-[var(--color-border)] text-[var(--color-text)] font-medium text-sm hover:border-primary/50 transition-colors"
                      >
                        Telepon
                      </a>
                    )}
                    {agent.email && (
                      <a
                        href={`mailto:${agent.email}`}
                        className="inline-flex items-center justify-center px-4 py-3 rounded-card border border-[var(--color-border)] text-[var(--color-text)] font-medium text-sm hover:border-primary/50 transition-colors"
                      >
                        Email
                      </a>
                    )}
                  </div>
                  {agent.specialties?.length ? (
                    <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                      <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">Spesialisasi</p>
                      <p className="text-sm text-[var(--color-text)] mt-1">{agent.specialties.join(' • ')}</p>
                    </div>
                  ) : null}
                </div>
              </div>
            </aside>

            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] mb-6">
                Listing dari {agent.name}
              </h2>
              {agentListings.length === 0 ? (
                <p className="text-[var(--color-text-muted)]">Belum ada listing untuk agen ini.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {agentListings.map((p, i) => (
                    <PropertyCard key={p.id} property={p} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
