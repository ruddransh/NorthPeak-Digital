import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   CTA BANNER — Full-width compelling call-to-action
   ============================================================ */
export default function CTABanner() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section
      id="cta"
      className="cta-banner"
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <div
          ref={ref}
          className={`cta-banner-inner fade-in-scale ${isVisible ? 'visible' : ''}`}
        >
          {/* Decorative orb */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#384725',
              marginBottom: '24px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              position: 'relative',
              zIndex: 1,
            }}
            role="note"
            aria-label="Limited availability notice"
          >
            <span style={{
              width: '6px',
              height: '6px',
              background: '#22C55E',
              borderRadius: '50%',
              animation: 'blink 2s ease-in-out infinite',
            }} aria-hidden="true"/>
            Limited spots available this quarter
          </div>

          <h2 id="cta-heading">
            Ready to build something{' '}
            <span className="gradient-text">extraordinary?</span>
          </h2>

          <p>
            Let's talk about your project. Our first strategy call is always free —
            no pressure, no sales pitch. Just real conversation about your goals.
          </p>

          <div className="cta-banner-actions">
            <a
              href="#contact"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              aria-label="Book your free strategy call"
            >
              Book Your Free Strategy Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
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
              Explore Services
            </a>
          </div>

          {/* Guarantee note */}
          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--color-muted)',
              marginTop: '20px',
              marginBottom: 0,
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
            aria-label="Risk free guarantee"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1l1.5 3 3.5.5-2.5 2.5.6 3.5L7 9l-3.1 1.5.6-3.5L2 4.5 5.5 4z" stroke="#22C55E" strokeWidth="1.2" fill="rgba(34,197,94,0.2)"/>
            </svg>
            No commitment required · 30-day satisfaction guarantee · Full IP ownership
          </p>
        </div>
      </div>
    </section>
  );
}
