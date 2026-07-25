import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   PRICING SECTION — Three tiers with featured highlight
   ============================================================ */
const PLANS = [
  {
    tier:   'Starter',
    price:  '1,497',
    period: 'one-time',
    desc:   'Perfect for small businesses ready to make their mark online with a professional web presence.',
    cta:    'Get Started',
    featured: false,
    features: [
      { text: '5-page professional website',  included: true },
      { text: 'Mobile-responsive design',      included: true },
      { text: 'Basic SEO setup',               included: true },
      { text: 'Contact form integration',      included: true },
      { text: '1 month free support',          included: true },
      { text: 'E-commerce functionality',      included: false },
      { text: 'Custom animations',             included: false },
      { text: 'CMS integration',               included: false },
      { text: 'AI automation',                 included: false },
    ],
  },
  {
    tier:    'Growth',
    price:   '3,997',
    period:  'one-time',
    desc:    'For growing businesses that need a high-performance digital foundation to scale with confidence.',
    cta:     'Start Growing',
    featured: true,
    badge:   'Most Popular',
    features: [
      { text: 'Up to 15-page custom website',  included: true },
      { text: 'Advanced UI/UX design',          included: true },
      { text: 'Full SEO optimisation',          included: true },
      { text: 'CMS / Blog integration',         included: true },
      { text: 'E-commerce (up to 50 products)', included: true },
      { text: 'Custom animations & interactions',included: true },
      { text: '3 months priority support',      included: true },
      { text: 'Analytics dashboard setup',      included: true },
      { text: 'AI automation workflows',        included: false },
    ],
  },
  {
    tier:   'Enterprise',
    price:  '9,997',
    period: 'starting from',
    desc:   'End-to-end digital transformation for established brands with complex requirements and bold ambitions.',
    cta:    'Let\'s Talk',
    featured: false,
    features: [
      { text: 'Unlimited pages & complexity',   included: true },
      { text: 'Custom design system',           included: true },
      { text: 'Full-stack development',         included: true },
      { text: 'AI automation workflows',        included: true },
      { text: 'Unlimited e-commerce products',  included: true },
      { text: 'Advanced SEO & content strategy',included: true },
      { text: 'Dedicated account manager',      included: true },
      { text: '12 months priority support',     included: true },
      { text: 'Monthly performance reviews',    included: true },
    ],
  },
];

const CheckIcon = ({ included }) => (
  <svg
    className={`feature-check ${included ? 'green' : ''}`}
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    {included ? (
      <>
        <circle cx="9" cy="9" r="9" fill="rgba(92,110,74,0.15)"/>
        <path d="M5.5 9l2.5 2.5 4.5-5" stroke="#5C6E4A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ) : (
      <>
        <circle cx="9" cy="9" r="9" fill="rgba(122,117,105,0.10)"/>
        <path d="M6 9h6" stroke="rgba(122,117,105,0.4)" strokeWidth="1.7" strokeLinecap="round"/>
      </>
    )}
  </svg>
);

function PricingCard({ plan, index }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  const handleCta = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <li style={{ listStyle: 'none' }}>
      <div
        ref={ref}
        className={`pricing-card ${plan.featured ? 'featured' : ''} fade-in-scale ${isVisible ? 'visible' : ''}`}
        style={{ transitionDelay: `${index * 100}ms` }}
        aria-label={`${plan.tier} plan pricing details`}
      >
        {plan.featured && (
          <div className="pricing-badge" aria-label="Recommended plan">
            {plan.badge}
          </div>
        )}

        <h3 className="pricing-tier">{plan.tier}</h3>

        <div className="pricing-price" aria-label={`Price: $${plan.price} ${plan.period}`}>
          <span className="pricing-currency">$</span>
          <span className="pricing-amount">{plan.price}</span>
        </div>
        <div className="pricing-period">{plan.period}</div>

        <p className="pricing-desc">{plan.desc}</p>

        <ul
          className="pricing-features"
          aria-label={`Features included in ${plan.tier} plan`}
        >
          {plan.features.map((feature) => (
            <li key={feature.text} className="pricing-feature">
              <CheckIcon included={feature.included} />
              <span style={{ color: feature.included ? 'var(--color-text)' : 'var(--color-muted)', textDecoration: feature.included ? 'none' : 'line-through' }}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        <button
          className={`pricing-cta ${plan.featured ? 'solid' : 'outline'}`}
          onClick={handleCta}
          aria-label={`${plan.cta} — ${plan.tier} plan`}
        >
          {plan.cta}
          <span aria-hidden="true" style={{ marginLeft: '6px' }}>→</span>
        </button>
      </div>
    </li>
  );
}

export default function Pricing() {
  const { ref: headerRef, isVisible: headerVisible } = useIntersectionObserver();

  return (
    <section
      id="pricing"
      className="pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`section-header fade-in ${headerVisible ? 'visible' : ''}`}
        >
          <div className="section-label" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <circle cx="6" cy="6" r="3"/>
            </svg>
            Transparent Pricing
          </div>
          <h2 id="pricing-heading" className="section-title">
            Investment plans for{' '}
            <span className="gradient-text">every stage</span>
          </h2>
          <p className="section-subtitle">
            No hidden fees. No surprises. Just straightforward pricing
            that scales with your ambition.
          </p>
        </div>

        {/* Pricing cards */}
        <ul
          className="pricing-grid"
          aria-label="Available pricing plans"
          style={{ listStyle: 'none', padding: 0, margin: 0 }}
        >
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.tier} plan={plan} index={i} />
          ))}
        </ul>

        {/* Footer note */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '36px',
            fontSize: '0.82rem',
            color: 'var(--color-muted)',
          }}
        >
          All plans include a free 30-minute strategy consultation. Custom enterprise quotes available.{' '}
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-primary)',
              cursor: 'pointer',
              font: 'inherit',
              fontWeight: 600,
              padding: 0,
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
            }}
          >
            Talk to our team →
          </button>
        </p>
      </div>
    </section>
  );
}
