import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/properti', label: 'Properti' },
  { to: '/agen', label: 'Agen Kami' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <motion.header
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Rumah Impian Tangerang Selatan - Beranda">
          <span className="logo-circle">
            <img src="/profile/companyProfile.jpg" alt="" width="48" height="48" fetchPriority="high" className="logo-img" />
          </span>
          <span className="logo-text">
            <span className="logo-title">Rumah Impian</span>
            <span className="logo-subtitle">Tangerang Selatan</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Navigasi utama">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${location.pathname === to ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link to="/agen" className="btn btn-primary nav-cta">
          Hubungi Kami
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={mobileOpen ? 'open' : ''} />
          <span className={mobileOpen ? 'open' : ''} />
          <span className={mobileOpen ? 'open' : ''} />
        </button>
      </div>

      <div className="marquee-wrap">
        <div className="marquee">
          <span>Bintaro</span>
          <span>BSD</span>
          <span>Alam Sutera</span>
          <span>Ciputat</span>
          <span>Pondok Aren</span>
          <span>Lippo Karawaci</span>
          <span>Serpong</span>
          <span>Gading Serpong</span>
          <span>Tangerang Selatan</span>
          <span>Bintaro</span>
          <span>BSD</span>
          <span>Alam Sutera</span>
          <span>Ciputat</span>
          <span>Pondok Aren</span>
          <span>Lippo Karawaci</span>
          <span>Serpong</span>
          <span>Gading Serpong</span>
          <span>Tangerang Selatan</span>
          <span>jakarta selatan</span>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="nav-mobile"
            aria-label="Menu mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map(({ to, label }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={to}
                  className={`nav-mobile-link ${location.pathname === to ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <Link
              to="/agen"
              className="btn btn-primary nav-mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Hubungi Kami
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(10, 15, 14, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--color-border);
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--color-text);
          font-family: var(--font-heading);
          font-weight: 700;
          text-decoration: none;
          transition: opacity var(--transition);
        }
        .logo:hover { color: var(--color-text); opacity: 0.92; }
        .logo-circle {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid var(--color-primary);
          box-shadow: 0 0 0 1px rgba(45, 212, 191, 0.2);
          transition: box-shadow var(--transition), border-color var(--transition);
        }
        .logo:hover .logo-circle {
          border-color: var(--color-accent);
          box-shadow: 0 0 16px rgba(251, 191, 36, 0.25);
        }
        .logo-img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }
        .logo-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.05rem;
          line-height: 1.2;
        }
        .logo-title {
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          background: linear-gradient(135deg, var(--color-text) 0%, var(--color-text-muted) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .logo-subtitle {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--color-primary);
        }
        @media (max-width: 380px) {
          .logo-text { display: none; }
          .logo-circle { width: 42px; height: 42px; }
        }
        .nav-desktop {
          display: none;
        }
        @media (min-width: 768px) {
          .nav-desktop { display: flex; align-items: center; gap: 2rem; }
        }
        .nav-link {
          color: var(--color-text-muted);
          font-weight: 500;
          font-size: 0.95rem;
          position: relative;
        }
        .nav-link:hover, .nav-link.active { color: var(--color-text); }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--color-primary);
          border-radius: 1px;
        }
        .nav-cta { display: none; }
        @media (min-width: 768px) { .nav-cta { display: inline-flex; } }
        .nav-toggle {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 32px;
          height: 32px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        @media (min-width: 768px) { .nav-toggle { display: none; } }
        .nav-toggle span {
          display: block;
          height: 2px;
          background: var(--color-text);
          border-radius: 1px;
          transition: var(--transition);
        }
        .nav-toggle span:nth-child(1).open {
          transform: translateY(7px) rotate(45deg);
        }
        .nav-toggle span:nth-child(2).open { opacity: 0; }
        .nav-toggle span:nth-child(3).open {
          transform: translateY(-7px) rotate(-45deg);
        }
        .nav-mobile {
          position: absolute;
          top: 72px;
          left: 0;
          right: 0;
          background: var(--color-bg-soft);
          border-bottom: 1px solid var(--color-border);
          padding: 1rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        @media (min-width: 768px) { .nav-mobile { display: none; } }
        .nav-mobile-link {
          display: block;
          padding: 0.75rem;
          color: var(--color-text-muted);
          font-weight: 500;
          border-radius: var(--radius);
        }
        .nav-mobile-link:hover, .nav-mobile-link.active {
          color: var(--color-text);
          background: var(--color-surface);
        }
        .nav-mobile-cta { margin-top: 0.5rem; }
        .marquee-wrap {
          overflow: hidden;
          border-top: 1px solid var(--color-border);
          background: var(--color-surface);
          padding: 0.4rem 0;
        }
        .marquee {
          display: flex;
          gap: 2rem;
          animation: marquee 25s linear infinite;
          width: max-content;
        }
        .marquee span {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--color-text-muted);
          white-space: nowrap;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </motion.header>
  );
}
