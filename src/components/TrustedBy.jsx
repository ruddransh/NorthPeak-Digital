import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   TRUSTED BY — Company logo strip with marquee animation
   ============================================================ */

// Minimal SVG text logos for fictional companies
const BRANDS = [
  { name: 'Apex Ventures',    color: '#94A3B8' },
  { name: 'Elevate Commerce', color: '#94A3B8' },
  { name: 'Synapse Analytics',color: '#94A3B8' },
  { name: 'Orion Labs',       color: '#94A3B8' },
  { name: 'Cascade Systems',  color: '#94A3B8' },
  { name: 'PinnacleHQ',       color: '#94A3B8' },
  { name: 'Meridian Co',      color: '#94A3B8' },
  { name: 'Nova Digital',     color: '#94A3B8' },
];

function BrandLogo({ name }) {
  return (
    <span
      style={{
        fontSize:      '0.85rem',
        fontWeight:    700,
        letterSpacing: '-0.01em',
        color:         'var(--color-muted)',
        opacity:       0.85,
        whiteSpace:    'nowrap',
        userSelect:    'none',
        transition:    'opacity 0.2s ease',
        padding:       '0 4px',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.55')}
    >
      {name}
    </span>
  );
}

export default function TrustedBy() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className={`fade-in ${isVisible ? 'visible' : ''}`}
      style={{
        padding:     '48px 0',
        borderTop:   '1px solid var(--color-border)',
        borderBottom:'1px solid var(--color-border)',
        overflow:    'hidden',
        position:    'relative',
      }}
      aria-label="Trusted by leading companies"
    >
      {/* Gradient fade edges */}
      <div
        aria-hidden="true"
        style={{
          position:   'absolute',
          left:        0,
          top:         0,
          bottom:      0,
          width:       '120px',
          background:  'linear-gradient(90deg, var(--color-bg) 0%, transparent 100%)',
          zIndex:      1,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position:   'absolute',
          right:       0,
          top:         0,
          bottom:      0,
          width:       '120px',
          background:  'linear-gradient(270deg, var(--color-bg) 0%, transparent 100%)',
          zIndex:      1,
          pointerEvents: 'none',
        }}
      />

      {/* Label */}
      <div
        style={{
          textAlign:   'center',
          marginBottom:'28px',
          fontSize:    '0.75rem',
          fontWeight:  600,
          textTransform:'uppercase',
          letterSpacing:'0.1em',
          color:       'var(--color-muted)',
        }}
      >
        Trusted by teams at
      </div>

      {/* Scrolling strip — doubled for seamless loop */}
      <div
        style={{
          display:   'flex',
          alignItems:'center',
          gap:       '64px',
          animation: 'marquee 28s linear infinite',
          width:     'max-content',
        }}
        aria-hidden="true"
      >
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <BrandLogo key={`${brand.name}-${i}`} name={brand.name} />
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
