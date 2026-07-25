import { useEffect, useState, useRef } from 'react';

/* ============================================================
   NAVBAR — Sticky, blur-on-scroll, mobile hamburger
   ============================================================ */
const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'Services',     href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const menuRef = useRef(null);

  /* Blur effect on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /* Close menu on Escape key */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    // Smooth scroll after short delay to allow menu close animation
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <>
      {/* ── Main navbar ── */}
      <header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        role="banner"
      >
        <div className="nav-container">
          {/* Logo */}
          <a
            href="#home"
            className="nav-logo"
            aria-label="NorthPeak Digital — Go to homepage"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          >
            <span className="nav-logo-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M4 13 L9 5 L14 13"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 10.5 L11.5 10.5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="9" cy="4.5" r="1.5" fill="#22C55E" />
              </svg>
            </span>
            <span>NorthPeak <span style={{ color: 'var(--color-primary)' }}>Digital</span></span>
          </a>

          {/* Desktop nav links */}
          <nav aria-label="Primary navigation">
            <ul className="nav-links" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="nav-cta"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                  aria-label="Book a strategy call with NorthPeak Digital"
                >
                  Book Strategy Call
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ── Mobile full-screen menu ── */}
      <nav
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {/* Close button inside menu */}
        <button
          style={{
            position: 'absolute',
            top: '20px',
            right: '24px',
            background: 'none',
            border: 'none',
            color: 'var(--color-muted)',
            cursor: 'pointer',
            fontSize: '1.5rem',
            padding: '8px',
          }}
          onClick={() => setMenuOpen(false)}
          aria-label="Close mobile menu"
        >
          ✕
        </button>

        {/* Logo in mobile menu */}
        <div className="nav-logo" style={{ marginBottom: '24px', fontSize: '1.2rem' }}>
          <span className="nav-logo-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 13 L9 5 L14 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.5 10.5 L11.5 10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="9" cy="4.5" r="1.5" fill="#22C55E"/>
            </svg>
          </span>
          NorthPeak Digital
        </div>

        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="mobile-cta"
          tabIndex={menuOpen ? 0 : -1}
          onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
        >
          Book Strategy Call →
        </a>
      </nav>
    </>
  );
}
