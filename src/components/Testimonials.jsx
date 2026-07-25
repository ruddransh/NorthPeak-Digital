import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   TESTIMONIALS SECTION — 3 glassmorphism cards
   ============================================================ */
const TESTIMONIALS = [
  {
    quote:
      '"NorthPeak completely transformed our online presence. Within 3 months of launching our new site, our conversion rate tripled and inbound leads increased by 280%. The team is exceptional — they genuinely care about your business outcomes, not just deliverables."',
    name:    'Sarah Mitchell',
    company: 'Apex Ventures',
    role:    'CEO & Founder',
    avatar:  '/images/avatar-1.webp',
    rating:  5,
  },
  {
    quote:
      '"We\'d worked with three agencies before NorthPeak. None came close to this level of craft and communication. They rebuilt our e-commerce platform from the ground up — performance scores went from 42 to 97, and revenue grew 62% in the first quarter post-launch."',
    name:    'James Thornton',
    company: 'Elevate Commerce',
    role:    'Head of Digital',
    avatar:  '/images/avatar-2.webp',
    rating:  5,
  },
  {
    quote:
      '"The AI automation workflows NorthPeak built for us saves our team 30+ hours every week. But what really impressed me was their strategic thinking — they asked the right questions and delivered solutions we hadn\'t even thought of. Couldn\'t recommend them more highly."',
    name:    'Dr. Priya Nair',
    company: 'Synapse Analytics',
    role:    'Chief Operating Officer',
    avatar:  '/images/avatar-3.webp',
    rating:  5,
  },
];

function StarRating({ rating }) {
  return (
    <div className="testimonial-stars" aria-label={`${rating} out of 5 stars`} role="img">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={i < rating ? '#B8912A' : 'rgba(148,163,184,0.3)'}
          aria-hidden="true"
        >
          <path d="M8 1l1.9 4 4.5.6-3.3 3.2.8 4.6L8 11.3l-3.9 2.1.8-4.6L1.6 5.6 6.1 5z"/>
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <li style={{ listStyle: 'none' }}>
      <article
        ref={ref}
        className={`testimonial-card fade-in-scale ${isVisible ? 'visible' : ''}`}
        style={{ transitionDelay: `${index * 100}ms` }}
        aria-label={`Testimonial from ${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
      >
        <StarRating rating={testimonial.rating} />

        <blockquote className="testimonial-quote">
          {testimonial.quote}
        </blockquote>

        <footer className="testimonial-author">
          <img
            src={testimonial.avatar}
            alt={`${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
            className="testimonial-avatar"
            loading="lazy"
            decoding="async"
            width="44"
            height="44"
          />
          <div>
            <div className="testimonial-name">{testimonial.name}</div>
            <div className="testimonial-company">
              {testimonial.role} · {testimonial.company}
            </div>
          </div>
        </footer>
      </article>
    </li>
  );
}

export default function Testimonials() {
  const { ref: headerRef, isVisible: headerVisible } = useIntersectionObserver();

  return (
    <section
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-heading"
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
            Client Stories
          </div>
          <h2 id="testimonials-heading" className="section-title">
            Trusted by founders,{' '}
            <span className="gradient-text">loved by teams</span>
          </h2>
          <p className="section-subtitle">
            Don't take our word for it. Here's what the people we've worked with
            have to say about their experience with NorthPeak Digital.
          </p>
        </div>

        {/* Testimonial cards */}
        <ul
          className="testimonials-grid"
          aria-label="Client testimonials"
          style={{ listStyle: 'none', padding: 0, margin: 0 }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </ul>

        {/* Trust indicators */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '32px',
            marginTop: '56px',
            flexWrap: 'wrap',
          }}
          aria-label="Trust badges"
        >
          {[
            { icon: '🏆', text: 'Clutch Top Agency 2024' },
            { icon: '⭐', text: '4.9 / 5.0 Average Rating' },
            { icon: '🔒', text: 'NDA & IP Protected' },
            { icon: '🌍', text: 'Clients in 18+ Countries' },
          ].map((badge) => (
            <div
              key={badge.text}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.82rem',
                color: 'var(--color-muted)',
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--color-border)',
                borderRadius: '100px',
              }}
            >
              <span aria-hidden="true">{badge.icon}</span>
              {badge.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
