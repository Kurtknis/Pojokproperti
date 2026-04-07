import { motion } from 'framer-motion';

const values = [
  { title: 'Integritas', desc: 'Transparan dalam setiap transaksi dan informasi.' },
  { title: 'Profesional', desc: 'Tim terlatih dan berkomitmen pada layanan terbaik.' },
  { title: 'Fokus Klien', desc: 'Kebutuhan Anda yang menjadi prioritas kami.' },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="section">
        <div className="container about-grid">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Siapa Kami</h2>
            <p className="about-text">
              Rumah Impian Tangerang Selatan adalah tim agen properti yang fokus melayani wilayah Tangerang Selatan dan sekitarnya—BSD City, Alam Sutera, Ciputat, Pondok Aren, dan Lippo Karawaci. Kami membantu klien menemukan rumah, apartemen, ruko, maupun properti investasi dengan proses yang transparan dan profesional.
            </p>
            <p className="about-text">
              Setiap agen kami berpengalaman dan siap mendampingi Anda dari tahap pencarian, survey, negosiasi, hingga proses legal. Kami juga aktif di media sosial untuk berbagi listing terbaru dan tips properti.
            </p>
          </motion.div>
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="about-image-wrap">
              <img
                src="/maps/tangsel-map.png"
                alt="Peta area layanan Rumah Impian: Tangerang Selatan, Jakarta, Banten — BSD, Bintaro, Serpong, Pondok Cabe"
                width={800}
                height={600}
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <motion.h2
            className="section-title text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Nilai-nilai Kami
          </motion.h2>
          <div className="values-grid">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="value-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .about-grid {
          display: grid;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1fr 1fr; }
        }
        .about-text {
          color: var(--color-text-muted);
          margin-bottom: 1.25rem;
          line-height: 1.7;
        }
        .about-image-wrap {
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow);
          aspect-ratio: 4/3;
        }
        .about-image-wrap img { width: 100%; height: 100%; object-fit: cover; }
        .values-section { background: var(--color-bg-soft); }
        .text-center { text-align: center; margin-bottom: 2.5rem; }
        .values-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) { .values-grid { grid-template-columns: repeat(3, 1fr); } }
        .value-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 2rem;
          transition: var(--transition);
        }
        .value-card:hover {
          border-color: var(--color-primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow);
        }
        .value-card h3 { font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-primary); }
        .value-card p { color: var(--color-text-muted); font-size: 0.95rem; }
      `}</style>
    </motion.div>
  );
}
