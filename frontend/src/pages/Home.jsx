import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { featuredListings } from '../data/listings';
import { agents as staticAgents } from '../data/agents';

const features = [
  {
    title: 'Properti Terkurasi',
    desc: 'Setiap listing kami diverifikasi untuk memastikan kualitas dan legalitas.',
  },
  {
    title: 'Agen Berpengalaman',
    desc: 'Tim profesional siap membantu dari pencarian hingga proses jual-beli.',
  },
  {
    title: 'Wilayah Fokus',
    desc: 'Spesialis Tangerang Selatan: BSD, Alam Sutera, Ciputat, dan sekitarnya.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

const heroImages = ['/mainimg/img1.png', '/mainimg/img2.png', '/mainimg/img3.png', '/mainimg/img4.png'];

export default function Home() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [dragStart, setDragStart] = useState(null);
  const featured = featuredListings;
  const agents = staticAgents;
  const agentsLoading = false;

  const handleHeroPointerDown = (e) => {
    setDragStart({ x: e.clientX ?? e.touches?.[0]?.clientX, index: heroIndex });
  };
  const handleHeroPointerUp = (e) => {
    if (!dragStart) return;
    const x = e.clientX ?? e.changedTouches?.[0]?.clientX;
    const delta = dragStart.x - x;
    const threshold = 40;
    if (delta > threshold) {
      setHeroIndex((i) => (i + 1) % heroImages.length);
    } else if (delta < -threshold) {
      setHeroIndex((i) => (i - 1 + heroImages.length) % heroImages.length);
    }
    setDragStart(null);
  };

  const formatPrice = (n) => {
    if (n >= 1e9) return `Rp ${(n / 1e9).toFixed(1)} M`;
    if (n >= 1e6) return `Rp ${(n / 1e6).toFixed(0)} Jt`;
    return `Rp ${n?.toLocaleString('id-ID')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="hero">
        <div className="hero-gradient-bg" aria-hidden="true" />
        <div className="gradient-orb gradient-orb-1" />
        <div className="gradient-orb gradient-orb-2" />
        <div className="gradient-orb gradient-orb-3" />
        <div className="container hero-inner">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="hero-badge">Properti Tangerang Selatan</span>
            <h1 className="hero-title">
              Temukan <span className="highlight">Rumah Impian</span> Anda
            </h1>
            <p className="hero-desc">
              Kami membantu Anda menemukan properti terbaik—rumah, apartemen, atau investasi—dengan layanan profesional dan terpercaya.
            </p>
            <div className="hero-actions">
              <Link to="/properti" className="btn btn-primary">
                Lihat Properti
              </Link>
              <a href="#agen-kami" className="btn btn-outline">
                Kenali Agen Kami
              </a>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div
              className="hero-image-wrap"
              onPointerDown={handleHeroPointerDown}
              onPointerUp={handleHeroPointerUp}
              onPointerLeave={handleHeroPointerUp}
            >
              <img
                key={heroIndex}
                src={heroImages[heroIndex]}
                alt="Properti pilihan Rumah Impian di Tangerang Selatan — rumah dan apartemen terkurasi"
                width={800}
                height={500}
                fetchPriority="high"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'; }}
              />
            </div>
            <p className="hero-drag-hint">Geser kiri/kanan untuk ganti gambar</p>
          </motion.div>
        </div>
      </section>

      {/* Mengapa Memilih Kami + Agen Kami: both always in DOM for SEO; anchor #agen-kami for smooth scroll */}
      <section className="section landing-section" id="landing-section">
        <div className="container landing-inner">
          <article className="landing-article">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Mengapa Memilih Kami?</h2>
              <p className="landing-lead">
                Rumah Impian Tangerang Selatan adalah mitra terpercaya untuk properti di kawasan BSD, Alam Sutera, Bintaro, dan akses tol. Kami menyediakan pilihan rumah modern, cluster, dan investasi dengan proses transparan.
              </p>
              <p>
                Tim agen kami berpengalaman mendampingi dari pencarian, survey, negosiasi, hingga proses legal. Sudah ratusan keluarga mempercayakan rumah impian mereka kepada kami. Konsultasi gratis—tanpa biaya dan tanpa kewajiban.
              </p>
              <ul className="landing-list">
                <li>Properti terkurasi dan terverifikasi</li>
                <li>Booking terjangkau, angsuran ringan</li>
                <li>Lokasi strategis: dekat BSD, Bintaro, akses tol &amp; KRL</li>
                <li>property andalan impian rumah anda &amp; benefit lainnya untuk unit pilihan</li>
              </ul>
              <Link to="/agen" className="btn btn-primary">
                Konsultasi Sekarang
              </Link>
            </motion.div>
          </article>
          <aside className="landing-aside">
            <motion.div
              className="video-aside"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Lihat Properti Kami</h3>
              <div className="video-wrap">
                <iframe
                  src="https://www.instagram.com/reel/DTwh6uBkyQg/embed/"
                  title="Rumah Impian — Instagram Reel"
                  className="instagram-embed"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
              <a
                href="https://www.instagram.com/reel/DTwh6uBkyQg/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="video-link"
              >
                Tonton di Instagram
              </a>
            </motion.div>
          </aside>
        </div>
      </section>

      {/* Agen Kami: always in DOM for SEO; id for anchor link from "Kenali Agen Kami" */}
      <section id="agen-kami" className="section agents-landing-section" aria-labelledby="agen-kami-heading">
        <div className="container">
          <motion.div
            className="agents-landing-inner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="agents-landing-header">
              <span className="section-badge">Tim Kami</span>
              <h2 id="agen-kami-heading" className="section-title">Agen Kami</h2>
              <p className="section-subtitle">Tim profesional siap membantu Anda menemukan properti yang tepat.</p>
            </div>
            {agentsLoading ? (
              <div className="agents-loading">
                <div className="loading-spinner" />
                <p>Memuat agen...</p>
              </div>
            ) : (
              <motion.div
                className="agents-landing-grid"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, staggerChildren: 0.06, delayChildren: 0.1 }}
              >
                {(agents.length ? agents : staticAgents).map((agent, i) => (
                  <motion.article
                    key={agent.id}
                    className="agent-card-landing"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                  >
                    <div className="agent-card-inner">
                      <div className="agent-image-wrap">
                        <img src={agent.image} alt={`${agent.name}, ${agent.role} — Rumah Impian Tangerang Selatan`} width={400} height={400} loading="lazy" />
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
                          <a href={`https://wa.me/${agent.whatsapp || ''}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">WhatsApp</a>
                          <a href={`mailto:${agent.email}`} className="btn btn-outline btn-sm">Email</a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
            <div className="agents-landing-cta">
              <Link to="/agen" className="btn btn-outline">Lihat Semua Agen</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section features-section" aria-labelledby="features-heading">
        <div className="container">
          <h2 id="features-heading" className="section-title visually-hidden">Layanan Rumah Impian Tangerang Selatan</h2>
          <motion.div
            className="features-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {features.map((f, i) => (
              <motion.div key={i} className="feature-card" variants={item}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="section listings-section" aria-labelledby="listings-heading">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
            id="listings-heading"
          >
            <h2 className="section-title">Properti Pilihan</h2>
            <p className="section-subtitle">
              Berbagai pilihan properti terkurasi di Tangerang Selatan dan sekitarnya.
            </p>
          </motion.div>
          <motion.div
            className="listings-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {(featured.length ? featured : Array(3).fill(null)).slice(0, 6).map((listing, i) => (
              <motion.div key={listing?.id || i} variants={item}>
                <Link to="/properti" className="listing-card">
                  <div className="listing-image">
                    <img
                      src={listing?.image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'}
                      alt={listing?.title ? `${listing.title}, ${listing?.location || 'Tangerang Selatan'}` : 'Properti Rumah Impian Tangerang Selatan'}
                      width={800}
                      height={500}
                      loading="lazy"
                    />
                    <span className="listing-type">{listing?.type || 'Rumah'}</span>
                  </div>
                  <div className="listing-body">
                    <h3>{listing?.title || 'Rumah Modern'}</h3>
                    <p className="listing-location">{listing?.location || 'Tangerang Selatan'}</p>
                    <div className="listing-meta">
                      {listing?.beds != null && <span>{listing.beds} KT</span>}
                      {listing?.baths != null && <span>{listing.baths} KM</span>}
                      {listing?.area != null && <span>{listing.area} m²</span>}
                    </div>
                    <p className="listing-price">{listing?.price ? formatPrice(listing.price) : 'Hubungi'}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-cta"
          >
            <Link to="/properti" className="btn btn-outline">
              Lihat Semua Properti
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <motion.div
            className="cta-box"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Siap Mewujudkan Rumah Impian?</h2>
            <p>Konsultasi gratis dengan agen kami. Tanpa biaya, tanpa kewajiban.</p>
            <Link to="/agen" className="btn btn-primary btn-lg">
              Mulai Konsultasi
            </Link>
          </motion.div>
        </div>
      </section>

      <style>{`
        .hero {
          position: relative;
          padding: 6rem 0 4rem;
          overflow: hidden;
        }
        .hero-gradient-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            var(--color-bg) 0%,
            var(--color-bg-soft) 25%,
            rgba(45, 212, 191, 0.08) 50%,
            var(--color-bg-soft) 75%,
            rgba(251, 191, 36, 0.06) 100%
          );
          background-size: 400% 400%;
          animation: heroGradientShift 12s ease infinite;
          z-index: 0;
        }
        @keyframes heroGradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .hero .gradient-orb {
          z-index: 1;
        }
        .hero .gradient-orb-1 {
          animation: orbFloat1 10s ease-in-out infinite;
        }
        .hero .gradient-orb-2 {
          animation: orbFloat2 12s ease-in-out infinite;
          animation-delay: -1s;
        }
        .hero .gradient-orb-3 {
          width: 280px;
          height: 280px;
          background: var(--color-primary-dim);
          top: 50%;
          left: 30%;
          animation: orbFloat3 11s ease-in-out infinite;
          animation-delay: -3s;
        }
        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.25; }
          25% { transform: translate(60px, -80px) scale(1.12); opacity: 0.35; }
          50% { transform: translate(-40px, 50px) scale(0.92); opacity: 0.28; }
          75% { transform: translate(80px, 30px) scale(1.08); opacity: 0.32; }
        }
        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.22; }
          25% { transform: translate(-70px, -50px) scale(1.1); opacity: 0.3; }
          50% { transform: translate(50px, 70px) scale(0.95); opacity: 0.26; }
          75% { transform: translate(-30px, 40px) scale(1.05); opacity: 0.28; }
        }
        @keyframes orbFloat3 {
          0%, 100% { transform: translate(-50%, -50%) translate(0, 0) scale(1); opacity: 0.2; }
          25% { transform: translate(-50%, -50%) translate(80px, -60px) scale(1.15); opacity: 0.3; }
          50% { transform: translate(-50%, -50%) translate(-60px, 80px) scale(0.9); opacity: 0.25; }
          75% { transform: translate(-50%, -50%) translate(-30px, -40px) scale(1.08); opacity: 0.28; }
        }
        .hero-inner {
          position: relative;
          z-index: 2;
          display: grid;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .hero-inner { grid-template-columns: 1fr 1fr; gap: 4rem; padding: 4rem 0 6rem; }
        }
        .hero-badge {
          display: inline-block;
          padding: 0.35rem 0.85rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-primary);
          margin-bottom: 1.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 3.75rem);
          margin-bottom: 1rem;
          line-height: 1.15;
        }
        .hero-title .highlight {
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-desc {
          color: var(--color-text-muted);
          font-size: 1.1rem;
          max-width: 480px;
          margin-bottom: 2rem;
          line-height: 1.7;
        }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 1rem; }
        .hero-visual { position: relative; }
        .hero-image-wrap {
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow);
          aspect-ratio: 16/10;
          cursor: grab;
          user-select: none;
        }
        .hero-image-wrap:active { cursor: grabbing; }
        .hero-image-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
        .hero-drag-hint {
          margin-top: 0.5rem;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          text-align: center;
        }
        .landing-section { background: var(--color-bg-soft); padding-top: 3rem; padding-bottom: 4rem; }
        .landing-inner {
          display: grid;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .landing-inner { grid-template-columns: 1fr 380px; gap: 3rem; }
        }
        .landing-article {
          font-size: 1rem;
          line-height: 1.75;
        }
        .landing-article .section-title { margin-bottom: 1rem; }
        .landing-lead {
          color: var(--color-text-muted);
          font-size: 1.05rem;
          margin-bottom: 1.25rem;
        }
        .landing-article p { margin-bottom: 1rem; color: var(--color-text-muted); }
        .landing-list {
          margin: 1.25rem 0 1.5rem 1.25rem;
          color: var(--color-text-muted);
        }
        .landing-list li { margin-bottom: 0.5rem; }
        .video-aside {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 1.25rem;
          position: sticky;
          top: 6rem;
        }
        .video-aside h3 {
          font-size: 1.15rem;
          margin-bottom: 1rem;
        }
        .video-wrap {
          position: relative;
          width: 100%;
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--color-bg);
          aspect-ratio: 9/16;
          max-height: 520px;
        }
        .instagram-embed {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }
        .video-link {
          display: inline-block;
          margin-top: 0.75rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .features-section { padding-top: 2rem; }
        .features-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .features-grid { grid-template-columns: repeat(3, 1fr); }
        }
        .feature-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 2rem;
          transition: var(--transition);
        }
        .feature-card:hover {
          background: var(--color-surface-hover);
          transform: translateY(-4px);
          box-shadow: var(--shadow);
        }
        .feature-card h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
        .feature-card p { color: var(--color-text-muted); font-size: 0.95rem; }
        .listings-section { background: var(--color-bg-soft); }
        .section-header { text-align: center; margin-bottom: 2.5rem; }
        .listings-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 640px) { .listings-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .listings-grid { grid-template-columns: repeat(3, 1fr); } }
        .listing-card {
          display: block;
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--color-border);
          transition: var(--transition);
          color: inherit;
        }
        .listing-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow);
          border-color: var(--color-primary);
        }
        .listing-image {
          position: relative;
          aspect-ratio: 16/10;
          overflow: hidden;
        }
        .listing-image img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition); }
        .listing-card:hover .listing-image img { transform: scale(1.05); }
        .listing-type {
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
        .listing-body { padding: 1.25rem; }
        .listing-body h3 { font-size: 1.1rem; margin-bottom: 0.35rem; }
        .listing-location { color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 0.75rem; }
        .listing-meta {
          display: flex;
          gap: 1rem;
          color: var(--color-text-muted);
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
        }
        .listing-price { font-weight: 700; color: var(--color-primary); font-size: 1.1rem; }
        .section-cta { text-align: center; margin-top: 2rem; }
        .cta-section { padding: 4rem 0; }
        .cta-box {
          background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-hover) 100%);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          text-align: center;
        }
        .cta-box h2 { font-size: clamp(1.75rem, 3vw, 2.25rem); margin-bottom: 0.75rem; }
        .cta-box p { color: var(--color-text-muted); margin-bottom: 1.5rem; }
        .btn-lg { padding: 1rem 2rem; font-size: 1rem; }
        .agents-landing-section { background: var(--color-bg-soft); padding-top: 3rem; padding-bottom: 4rem; scroll-margin-top: 6rem; }
        .section-badge {
          display: inline-block;
          padding: 0.3rem 0.75rem;
          background: rgba(45, 212, 191, 0.12);
          color: var(--color-primary);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border-radius: 999px;
          margin-bottom: 0.75rem;
        }
        .agents-landing-inner { padding: 0; max-width: 100%; margin: 0 auto; }
        .agents-landing-header { text-align: center; margin-bottom: 2rem; position: relative; }
        .agents-landing-header .section-title { margin-bottom: 0.35rem; font-size: 1.75rem; }
        .agents-landing-header .section-subtitle { margin: 0 auto 0.5rem; font-size: 0.9rem; max-width: 520px; }
        .agents-landing-cta { display: flex; justify-content: center; gap: 0.75rem; margin-top: 2rem; flex-wrap: wrap; }
        .agents-landing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.9rem;
        }
        @media (min-width: 640px) { .agents-landing-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; } }
        @media (min-width: 1024px) { .agents-landing-grid { grid-template-columns: repeat(3, 1fr); gap: 1rem; } }
        .agent-card-landing .agent-card-inner {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          transition: var(--transition);
        }
        .agent-card-landing:hover .agent-card-inner { box-shadow: var(--shadow); border-color: var(--color-primary); }
        .agent-card-landing .agent-image-wrap { position: relative; aspect-ratio: 1; max-height: 140px; overflow: hidden; }
        .agent-card-landing .agent-image-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
        .agent-card-landing:hover .agent-image-wrap img { transform: scale(1.05); }
        .agent-card-landing .agent-content { padding: 0.65rem 0.85rem; flex: 1; display: flex; flex-direction: column; gap: 0.2rem; }
        .agent-card-landing .agent-content h3 { font-size: 0.95rem; }
        .agent-card-landing .agent-role { color: var(--color-primary); font-size: 0.7rem; font-weight: 600; }
        .agent-card-landing .agent-bio { color: var(--color-text-muted); font-size: 0.75rem; line-height: 1.4; min-height: 2.2em; }
        .agent-card-landing .agent-specialties { display: flex; flex-wrap: wrap; gap: 0.25rem; }
        .agent-card-landing .agent-tag { padding: 0.12rem 0.4rem; background: rgba(45, 212, 191, 0.15); color: var(--color-primary); font-size: 0.6rem; font-weight: 500; border-radius: 999px; }
        .agent-card-landing .agent-actions { display: flex; gap: 0.4rem; margin-top: 0.5rem; }
        .agent-card-landing .agent-actions .btn { flex: 1; padding: 0.35rem 0.5rem; font-size: 0.75rem; }
        .agents-loading { text-align: center; padding: 2rem; color: var(--color-text-muted); }
        .loading-spinner { width: 40px; height: 40px; margin: 0 auto 0.75rem; border: 2px solid var(--color-border); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </motion.div>
  );
}
