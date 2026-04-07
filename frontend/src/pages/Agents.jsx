import { motion } from 'framer-motion';
import { agents } from '../data/agents';

export default function Agents() {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, rotateY: -8 },
    show: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="page-hero agents-hero">
        <div className="container">
          <motion.span
            className="page-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Tim Kami
          </motion.span>
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Agen Kami
          </motion.h1>
          <motion.p
            className="page-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Tim profesional siap membantu Anda menemukan properti yang tepat.
          </motion.p>
        </div>
      </section>

      <section className="section agents-section">
        <div className="container">
          <motion.div
              className="agents-grid"
              variants={container}
              initial="hidden"
              animate="show"
            >
{agents.map((agent) => (
                <motion.article
                  key={agent.id}
                  className="agent-card"
                  variants={cardVariants}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                >
                  <div className="agent-card-inner">
                    <div className="agent-image-wrap">
                      <img src={agent.image} alt={`${agent.name}, ${agent.role} — Agen Rumah Impian Tangerang Selatan`} width={400} height={333} loading="lazy" />
                      <div className="agent-image-overlay" />
                    </div>
                    <div className="agent-content">
                      <h3>{agent.name}</h3>
                      <p className="agent-role">{agent.role}</p>
                      <p className="agent-bio">{agent.bio}</p>
                      <div className="agent-specialties">
                        {agent.specialties?.map((s) => (
                          <span key={s} className="agent-tag">{s}</span>
                        ))}
                      </div>
                      <div className="agent-actions">
                        <a
                          href={`https://wa.me/${agent.whatsapp || agent.phone?.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          WhatsApp
                        </a>
                        <a href={`mailto:${agent.email}`} className="btn btn-outline btn-sm">
                          Email
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
        </div>
      </section>

      <style>{`
        .page-hero { padding: 2rem 0 1.5rem; text-align: center; }
        .page-badge {
          display: inline-block;
          padding: 0.25rem 0.6rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 999px;
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--color-primary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .page-title { font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 0.35rem; }
        .page-desc { color: var(--color-text-muted); font-size: 0.9rem; max-width: 480px; margin: 0 auto; }
        .agents-section { padding-top: 1.5rem; padding-bottom: 2.5rem; }
        .agents-loading {
          text-align: center;
          padding: 2rem 1rem;
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }
        .loading-spinner {
          width: 32px;
          height: 32px;
          margin: 0 auto 0.5rem;
          border: 2px solid var(--color-border);
          border-top-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .agents-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 640px) { .agents-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; } }
        @media (min-width: 1024px) { .agents-grid { grid-template-columns: repeat(3, 1fr); gap: 1.25rem; } }
        .agent-card {
          perspective: 1000px;
        }
        .agent-card-inner {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          transition: box-shadow var(--transition), border-color var(--transition);
        }
        .agent-card:hover .agent-card-inner {
          box-shadow: var(--shadow);
          border-color: var(--color-primary);
        }
        .agent-image-wrap {
          position: relative;
          aspect-ratio: 3/2.5;
          overflow: hidden;
        }
        .agent-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .agent-card:hover .agent-image-wrap img {
          transform: scale(1.04);
        }
        .agent-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, var(--color-surface) 25%, transparent 65%);
          opacity: 0.4;
          pointer-events: none;
        }
        .agent-content {
          padding: 0.9rem 1rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .agent-content h3 { font-size: 1rem; margin-bottom: 0; }
        .agent-role {
          color: var(--color-primary);
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.2rem;
        }
        .agent-bio {
          color: var(--color-text-muted);
          font-size: 0.8rem;
          line-height: 1.45;
          flex: 1;
          min-height: 2.6em;
        }
        .agent-specialties {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: 0.35rem;
        }
        .agent-tag {
          padding: 0.15rem 0.45rem;
          background: rgba(45, 212, 191, 0.15);
          color: var(--color-primary);
          font-size: 0.65rem;
          font-weight: 500;
          border-radius: 999px;
        }
        .agent-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.6rem;
        }
        .agent-actions .btn { flex: 1; padding: 0.4rem 0.65rem; font-size: 0.8rem; }
      `}</style>
    </motion.div>
  );
}
