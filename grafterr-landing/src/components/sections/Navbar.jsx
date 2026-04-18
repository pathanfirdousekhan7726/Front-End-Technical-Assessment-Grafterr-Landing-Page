import { useCallback, useState, useEffect } from 'react';
import useContent from '../../hooks/useContent';
import { fetchNavigation } from '../../services/api';
import GradientButton from '../ui/GradientButton';
import styles from './Navbar.module.css';

const Navbar = () => {
  const fetchFn = useCallback(() => fetchNavigation(), []);
  const { data, loading } = useContent(fetchFn);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="/" className={styles.logo} aria-label="Grafterr">
          <svg width="140" height="32" viewBox="0 0 140 32" fill="none">
            <rect x="0" y="6" width="20" height="20" rx="5" fill="url(#logoGrad)" />
            <path d="M6 16h8M10 12v8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            <text x="28" y="22" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="18" fill="white" letterSpacing="-0.5">
              Grafterr
            </text>
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#F97316" />
              </linearGradient>
            </defs>
          </svg>
        </a>

        {/* Desktop nav links */}
        {!loading && data && (
          <nav className={styles.links} aria-label="Main navigation">
            {data.links.map((link) => (
              <a key={link.id} href={link.href} className={styles.link}>
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {/* CTA */}
        {!loading && data && (
          <div className={styles.ctaWrap}>
            <GradientButton href={data.cta.href} size="sm">
              {data.cta.label}
            </GradientButton>
          </div>
        )}

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && !loading && data && (
        <div className={styles.mobileMenu}>
          {data.links.map((link) => (
            <a key={link.id} href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <GradientButton href={data.cta.href} size="sm">
            {data.cta.label}
          </GradientButton>
        </div>
      )}
    </header>
  );
};

export default Navbar;
