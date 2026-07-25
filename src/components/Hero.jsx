import { useEffect, useState } from 'react';

/* ============================================================
   HERO SECTION — Full-viewport, animated, responsive
   ============================================================ */
export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="hero"
      aria-label="Hero — NorthPeak Digital introduction"
    >
      {/* Animated background */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-pattern" />
      </div>

      <div className="container">
        <div className={`hero-content ${loaded ? 'loaded' : ''}`}>
          {/* ── Left column: copy ── */}
          <div>
            {/* Announcement badge */}
            <div className="hero-badge" role="note">
              <span className="hero-badge-dot" aria-hidden="true" />
              Trusted by 120+ businesses worldwide
            </div>

            {/* Headline */}
            <h1 className="hero-title">
              Websites that don't just{' '}
              <span className="gradient-text">look good</span>
              {' '}— they grow your business.
            </h1>

            {/* Supporting text */}
            <p className="hero-subtitle">
              NorthPeak Digital builds high-performance digital experiences that
              convert visitors into customers. Strategy, design, and technology —
              all under one roof.
            </p>

            {/* CTAs */}
            <div className="hero-actions">
              <a
                href="#contact"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="Book a free strategy call"
              >
                Book a Strategy Call
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <a
                href="#services"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="View our services"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M6 8l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                See Our Work
              </a>
            </div>

            {/* Social proof */}
            <div className="hero-social-proof" aria-label="Client satisfaction proof">
              <div className="hero-avatars" aria-hidden="true">
                <img src="/images/avatar-1.webp" alt="Client portrait 1" width="32" height="32" loading="lazy" />
                <img src="/images/avatar-2.webp" alt="Client portrait 2" width="32" height="32" loading="lazy" />
                <img src="/images/avatar-3.webp" alt="Client portrait 3" width="32" height="32" loading="lazy" />
              </div>
              <div>
                <div className="hero-stars" aria-label="5 out of 5 star rating">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#B8912A" aria-hidden="true">
                      <path d="M7 1l1.8 3.6 4 .6-2.9 2.8.7 4L7 10.1 3.4 12l.7-4L1.2 5.2l4-.6z" />
                    </svg>
                  ))}
                </div>
                <p className="hero-social-text">
                  <strong>98% client satisfaction</strong> — join 120+ happy clients
                </p>
              </div>
            </div>
          </div>

          {/* ── Right column: dashboard visual ── */}
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-dashboard">
              <img
                src="/images/hero-dashboard3.webp"
                alt="NorthPeak Digital — Strategy, Design, Technology illustrated as a glowing pyramid"
                className="hero-dashboard-img"
                width="580"
                height="362"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ borderColor: 'transparent', borderRadius: '24px' }}
              />

              {/* Floating stat card — top left */}
              <div className="hero-stat-card card-1" role="presentation">
                <div className="hero-stat-icon" style={{ background: 'rgba(92,110,74,0.18)' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 14l4-4 3 3 7-8" stroke="#5C6E4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="hero-stat-value">+3.5x</div>
                  <div className="hero-stat-label">Avg. Conversion Growth</div>
                </div>
              </div>

              {/* Floating stat card — bottom right */}
              <div className="hero-stat-card card-2" role="presentation">
                <div className="hero-stat-icon" style={{ background: 'rgba(184,145,42,0.18)' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="#B8912A" strokeWidth="2" />
                    <path d="M10 6v4l3 3" stroke="#B8912A" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="hero-stat-value">42% faster</div>
                  <div className="hero-stat-label">Website Performance</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.2s',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
          aria-hidden="true"
        >
          <span style={{ fontSize: '0.72rem', color: 'var(--color-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Scroll
          </span>
          <div style={{
            width: '24px',
            height: '38px',
            border: '1.5px solid rgba(148,163,184,0.3)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '5px',
          }}>
            <div style={{
              width: '3px',
              height: '8px',
              background: 'var(--color-primary)',
              borderRadius: '2px',
              animation: 'scroll-dot 1.8s ease-in-out infinite',
            }} />
          </div>
          <style>{`
            @keyframes scroll-dot {
              0%, 100% { transform: translateY(0); opacity: 1; }
              80% { transform: translateY(12px); opacity: 0.2; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
