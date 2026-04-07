import { Metadata } from 'next';
import { AgentCard } from '@/components/AgentCard';
import { getStaticAgents } from '@/lib/data-static';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Agen Properti',
  description: `Tim agen properti Rumah Impian siap membantu cari rumah impian Anda di Tangerang Selatan. Hubungi via WhatsApp atau email. | ${SITE_NAME}`,
  openGraph: {
    title: `Agen Kami | ${SITE_NAME}`,
    description: 'Tim agen properti profesional. Konsultasi gratis.',
  },
};

export default function AgentsPage() {
  const agents = getStaticAgents();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-2">
          Agen Kami
        </h1>
        <p className="text-[var(--color-text-muted)] mb-10">
          Tim profesional siap membantu Anda menemukan properti impian.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
