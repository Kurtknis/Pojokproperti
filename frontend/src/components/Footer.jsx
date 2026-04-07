import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const footerLinks = {
  Layanan: [
    { to: '/properti', label: 'Cari Properti' },
    { to: '/agen', label: 'Agen Kami' },
    { to: '/agen', label: 'Konsultasi' },
  ],
  Perusahaan: [
    { to: '/tentang', label: 'Tentang Kami' },
  ],
};

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Rumah Impian
            </Link>
            <p className="footer-tagline">
              Mitra terpercaya untuk properti impian Anda di Tangerang Selatan dan sekitarnya.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/rumahimpian.tangerangselatan/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                Instagram
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                WhatsApp
              </a>
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer-col">
              <h4>{title}</h4>
              <ul>
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rumah Impian Tangerang Selatan. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--color-bg-soft);
          border-top: 1px solid var(--color-border);
          padding: 4rem 0 2rem;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }
        @media (min-width: 640px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 1024px) {
          .footer-grid { grid-template-columns: 1.5fr 1fr 1fr; gap: 3rem; }
        }
        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.35rem;
          color: var(--color-text);
          margin-bottom: 1rem;
        }
        .footer-logo:hover { color: var(--color-primary); }
        .footer-tagline {
          color: var(--color-text-muted);
          font-size: 0.95rem;
          max-width: 280px;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .footer-social {
          display: flex;
          gap: 1rem;
        }
        .footer-social a {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          font-weight: 500;
        }
        .footer-social a:hover { color: var(--color-primary); }
        .footer-col h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1rem;
        }
        .footer-col ul { list-style: none; }
        .footer-col li { margin-bottom: 0.5rem; }
        .footer-col a {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }
        .footer-col a:hover { color: var(--color-primary); }
        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid var(--color-border);
        }
        .footer-bottom p {
          color: var(--color-text-muted);
          font-size: 0.85rem;
        }
      `}</style>
    </motion.footer>
  );
}
