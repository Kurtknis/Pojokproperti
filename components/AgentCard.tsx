'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

type Agent = {
  id: string;
  name: string;
  slug: string;
  role?: string | null;
  image?: string | null;
  rating?: number | null;
  reviewCount?: number;
  specialties?: string[];
};

export function AgentCard({ agent, index = 0 }: { agent: Agent; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="group"
    >
      <Link
        href={`/agents/${agent.slug}`}
        className="block rounded-card-lg overflow-hidden bg-surface border border-[var(--color-border)] p-5 hover:border-primary/40 transition-colors"
      >
        <div className="flex items-start gap-4">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden flex-shrink-0 bg-[var(--color-surface-hover)]">
            {agent.image ? (
              <Image
                src={agent.image}
                alt={`${agent.name} - Agen properti`}
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-xl font-heading font-bold text-primary/60">
                {agent.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-heading font-semibold text-[var(--color-text)] group-hover:text-primary transition-colors">
              {agent.name}
            </h3>
            {agent.role && (
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">{agent.role}</p>
            )}
            {agent.rating != null && (
              <p className="text-sm text-accent mt-1">
                ★ {agent.rating} {agent.reviewCount != null && `(${agent.reviewCount} ulasan)`}
              </p>
            )}
            {agent.specialties?.length ? (
              <p className="text-xs text-[var(--color-text-muted)] mt-2 line-clamp-2">
                {agent.specialties.join(' • ')}
              </p>
            ) : null}
            <span className="inline-block mt-3 text-sm font-medium text-primary group-hover:underline">
              Lihat profil →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
