import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { listings } from '../data/listings';

export default function Properties() {
  const formatPrice = (n) => {
    if (n >= 1e9) return `Rp ${(n / 1e9).toFixed(1)} M`;
    if (n >= 1e6) return `Rp ${(n / 1e6).toFixed(0)} Jt`;
    return `Rp ${n?.toLocaleString('id-ID')}`;
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { y: 24, opacity: 0 },
    show: { y: 0, opacity: 1 },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="page-hero">
        <div className="container">
          <motion.span
            className="page-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Properti
          </motion.span>
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Daftar Properti
          </motion.h1>
          <motion.p
            className="page-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Pilihan properti terkurasi di Tangerang Selatan dan sekitarnya.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            className="listings-grid listings-page-grid"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {listings.map((listing) => (
                <motion.div key={listing.id} variants={item}>
                  <div className="listing-card listing-card-static">
                    <div className="listing-image">
                      <img src={listing.image} alt={`${listing.title}, ${listing.location} — Rumah Impian`} width={800} height={500} loading="lazy" />
                      <span className="listing-type">{listing.type}</span>
                    </div>
                    <div className="listing-body">
                      <h3>{listing.title}</h3>
                      <p className="listing-location">{listing.location}</p>
                      <div className="listing-meta">
                        {listing.beds > 0 && <span>{listing.beds} KT</span>}
                        <span>{listing.baths} KM</span>
                        <span>{listing.area} m²</span>
                      </div>
                      <p className="listing-price">{formatPrice(listing.price)}</p>
                      <Link to="/agen" className="btn btn-outline btn-sm">
                        Tanya Agen
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          {listings.length === 0 && (
            <p className="no-listings">Belum ada listing. Hubungi kami untuk kebutuhan properti Anda.</p>
          )}
        </div>
      </section>

      <style>{`
        .page-hero { padding: 4rem 0 3rem; text-align: center; }
        .page-badge {
          display: inline-block;
          padding: 0.35rem 0.85rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-primary);
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .page-title { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 0.75rem; }
        .page-desc { color: var(--color-text-muted); font-size: 1.1rem; max-width: 560px; margin: 0 auto; }
        .listings-loading {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--color-text-muted);
        }
        .loading-spinner {
          width: 48px;
          height: 48px;
          margin: 0 auto 1rem;
          border: 3px solid var(--color-border);
          border-top-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .listings-page-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 640px) { .listings-page-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .listings-page-grid { grid-template-columns: repeat(3, 1fr); } }
        .listing-card-static {
          display: block;
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--color-border);
          transition: var(--transition);
          color: inherit;
          height: 100%;
        }
        .listing-card-static:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow);
          border-color: var(--color-primary);
        }
        .listing-card-static .listing-image {
          position: relative;
          aspect-ratio: 16/10;
          overflow: hidden;
        }
        .listing-card-static .listing-image img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition); }
        .listing-card-static:hover .listing-image img { transform: scale(1.05); }
        .listing-card-static .listing-type {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.35rem 0.75rem;
          background: var(--color-bg);
          color: var(--color-primary);
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 6px;
          text-transform: uppercase;
        }
        .listing-card-static .listing-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .listing-card-static .listing-body h3 { font-size: 1.1rem; }
        .listing-card-static .listing-price { font-weight: 700; color: var(--color-primary); font-size: 1.1rem; }
        .btn-sm { padding: 0.5rem 1rem; font-size: 0.9rem; }
        .no-listings { text-align: center; color: var(--color-text-muted); padding: 3rem; }
      `}</style>
    </motion.div>
  );
}
