import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useCounter } from '../hooks/useCounter';

/* ============================================================
   RESULTS / STATS SECTION — Animated counters on scroll
   ============================================================ */
const STATS = [
  {
    target:  120,
    suffix:  '+',
    label:   'Projects Delivered',
  },
  {
    target:  98,
    suffix:  '%',
    label:   'Client Satisfaction',
  },
  {
    target:  35,
    suffix:  'x',
    prefix:  '3.',
    label:   'Average Conversion Growth',
  },
  {
    target:  42,
    suffix:  '%',
    label:   'Faster Website Performance',
  },
];

function CounterStat({ stat, startCounting }) {
  // For the "3.5x" stat, we animate the "5" part
  const isDecimal = stat.prefix !== undefined;
  const count = useCounter(stat.target, 2200, startCounting);

  const displayValue = isDecimal
    ? `${stat.prefix}${count % 10}${stat.suffix}`
    : `${count}${stat.suffix}`;

  return (
    <li className="result-item">
      <span
        className="result-number"
        aria-label={`${displayValue} ${stat.label}`}
      >
        {displayValue}
      </span>
      <p className="result-label">{stat.label}</p>
    </li>
  );
}

export default function Results() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });
  const { ref: headerRef, isVisible: headerVisible } = useIntersectionObserver();

  return (
    <section
      id="results"
      className="results"
      aria-labelledby="results-heading"
    >
      <div className="container">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`section-header fade-in ${headerVisible ? 'visible' : ''}`}
          style={{ marginBottom: '48px' }}
        >
          <div className="section-label" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <circle cx="6" cy="6" r="3"/>
            </svg>
            By the Numbers
          </div>
          <h2 id="results-heading" className="section-title">
            Results that speak{' '}
            <span className="gradient-text">for themselves</span>
          </h2>
          <p className="section-subtitle">
            Real numbers from real projects. We let our outcomes do the talking.
          </p>
        </div>

        {/* Stats grid with intersection observer trigger */}
        <ul
          ref={ref}
          className="results-grid"
          aria-label="Key performance statistics"
          style={{ listStyle: 'none', padding: 0, margin: 0 }}
        >
          {STATS.map((stat) => (
            <CounterStat
              key={stat.label}
              stat={stat}
              startCounting={isVisible}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
