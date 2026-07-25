import { useState, useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   SERVICES SECTION — Carousel layout
   ============================================================ */

const SERVICES = [
  {
    title:    'Mobile App Development',
    subtitle: 'iOS · Android · React Native',
    desc:     'We build high-performance, native-feel mobile apps for iOS and Android — including cross-platform solutions with React Native — delivering smooth UX, offline support, and App Store-ready releases.',
    tags:     ['iOS', 'Android', 'React Native'],
    color:    '#5C6E4A',
    accent:   'rgba(92,110,74,0.15)',
    image:    '/service_mobile_app.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
  },
  {
    title:    'SaaS Development',
    subtitle: 'MVP · Multi-tenant · Cloud',
    desc:     'From idea to live MVP — we design and engineer scalable SaaS products with multi-tenant architecture, cloud infrastructure, subscription billing, and role-based access built in from day one.',
    tags:     ['MVP', 'Multi-tenant', 'Cloud'],
    color:    '#B8912A',
    accent:   'rgba(184,145,42,0.15)',
    image:    '/service_saas.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
  },
  {
    title:    'HRM Software Development',
    subtitle: 'Human Resource Management',
    desc:     'Custom HR platforms that centralise your workforce operations — from recruitment pipelines and onboarding to payroll, attendance tracking, leave management, and real-time HR analytics dashboards.',
    tags:     ['HR Portals', 'Payroll', 'Analytics'],
    color:    '#7B6FA0',
    accent:   'rgba(123,111,160,0.15)',
    image:    '/service_hrm.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 010 7.75"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
  },
  {
    title:    'UI/UX Design',
    subtitle: 'Wireframes · High-fidelity UI · Prototyping · Figma',
    desc:     'We design digital experiences that feel effortless and look stunning. Starting with wireframes, we iterate through high-fidelity UI screens and interactive Figma prototypes — all grounded in real user research and conversion best practices.',
    tags:     ['Wireframes', 'High-fidelity UI', 'Prototyping', 'Figma'],
    color:    '#C06C84',
    accent:   'rgba(192,108,132,0.15)',
    image:    '/service_uiux.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z"/>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
        <circle cx="11" cy="11" r="2"/>
      </svg>
    ),
  },
  {
    title:    'Performance Optimisation',
    subtitle: 'Core Web Vitals audits · 90+ speed scores',
    desc:     'Sluggish websites lose customers and rankings. We run deep Core Web Vitals audits, eliminate render-blocking bottlenecks, optimise assets, and fine-tune server configs to push your Lighthouse scores above 90+ — measurably improving SEO and conversions.',
    tags:     ['Core Web Vitals', '90+ Lighthouse', 'Speed'],
    color:    '#2E86AB',
    accent:   'rgba(46,134,171,0.15)',
    image:    '/service_performance.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    title:    'Custom Web Development',
    subtitle: 'Hand-coded · Next.js · React · TypeScript',
    desc:     'Every line of code matters. We hand-craft robust, scalable web applications using Next.js, React, and TypeScript — no bloated templates, no shortcuts. Clean architecture, accessible markup, and production-grade code from day one.',
    tags:     ['Next.js', 'React', 'TypeScript'],
    color:    '#5C6E4A',
    accent:   'rgba(92,110,74,0.15)',
    image:    '/service_webdev.webp',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
];

/* --- Image preview card --- */
function ImagePreview({ service }) {
  return (
    <div className="svc-mock" style={{ '--svc-color': service.color }}>
      {/* Browser chrome bar */}
      <div className="svc-mock-bar">
        <span className="svc-mock-dot" style={{ background: '#f87171' }} />
        <span className="svc-mock-dot" style={{ background: '#fbbf24' }} />
        <span className="svc-mock-dot" style={{ background: '#4ade80' }} />
        <div className="svc-mock-url">northpeak.dev/{service.title.toLowerCase().replace(/\s+/g, '-')}</div>
      </div>
      {/* Actual service image */}
      <div className="svc-img-wrap">
        <img
          src={service.image}
          alt={`${service.title} illustration`}
          className="svc-img"
          width="380"
          height="238"
          loading="lazy"
          decoding="async"
        />
        {/* Colored overlay badge */}
        <div className="svc-img-badge" style={{ background: service.color }}>
          <span style={{ color: '#fff' }}>{service.icon}</span>
          <span className="svc-img-badge-title">{service.title}</span>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState('next');
  const [animating, setAnimating] = useState(false);
  const timeoutRef = useRef(null);
  const { ref: headerRef, isVisible: headerVisible } = useIntersectionObserver();
  const { ref: bodyRef,   isVisible: bodyVisible   } = useIntersectionObserver({ threshold: 0.1 });

  const total   = SERVICES.length;
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  function go(direction) {
    if (animating) return;
    setDir(direction);
    setAnimating(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActive(direction === 'next' ? nextIdx : prevIdx);
      setAnimating(false);
    }, 320);
  }

  const current = SERVICES[active];

  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className={`section-header fade-in ${headerVisible ? 'visible' : ''}`}>
          <div className="section-label" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="3"/></svg>
            What We Do
          </div>
          <h2 id="services-heading" className="section-title">
            Everything you need to{' '}
            <span className="gradient-text">dominate online</span>
          </h2>
          <p className="section-subtitle">
            From strategy to launch — and everything in between. We're the full-stack
            digital partner that ambitious brands turn to for growth.
          </p>
        </div>

        {/* Carousel */}
        <div ref={bodyRef} className={`svc-carousel fade-in ${bodyVisible ? 'visible' : ''}`} aria-label="Services carousel">

          {/* Prev ghost card */}
          <button
            className="svc-side svc-side--prev"
            onClick={() => go('prev')}
            aria-label={`Previous service: ${SERVICES[prevIdx].title}`}
          >
            <div className="svc-side-inner">
              <div className="svc-side-title">{SERVICES[prevIdx].title}</div>
              <p className="svc-side-desc">{SERVICES[prevIdx].desc.slice(0, 90)}…</p>
              <span className="svc-side-read">Read more</span>
            </div>
          </button>

          {/* Left arrow */}
          <button className="svc-arrow svc-arrow--left" onClick={() => go('prev')} aria-label="Previous service">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          {/* Centre featured card */}
          <div
            className={`svc-center ${animating ? (dir === 'next' ? 'svc-exit-left' : 'svc-exit-right') : ''}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <ImagePreview service={current} />
          </div>

          {/* Right: info panel */}
          <div className={`svc-info ${animating ? 'svc-info-fade' : ''}`}>
            <div className="svc-info-tags" aria-label="Technology tags">
              {current.tags.map(t => (
                <span key={t} className="svc-tag" style={{ '--tag-color': current.color }}>{t}</span>
              ))}
            </div>
            <h3 className="svc-info-title">{current.title}</h3>
            <p className="svc-info-desc">{current.desc}</p>
            <a
              href="#contact"
              className="svc-read-more"
              aria-label={`Learn more about ${current.title}`}
              style={{ '--btn-color': current.color }}
            >
              <span>Learn more</span>
              <span className="svc-read-more-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          </div>

          {/* Right arrow */}
          <button className="svc-arrow svc-arrow--right" onClick={() => go('next')} aria-label="Next service">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>

          {/* Next ghost card */}
          <button
            className="svc-side svc-side--next"
            onClick={() => go('next')}
            aria-label={`Next service: ${SERVICES[nextIdx].title}`}
          >
            <div className="svc-side-inner">
              <div className="svc-side-title">{SERVICES[nextIdx].title}</div>
              <p className="svc-side-desc">{SERVICES[nextIdx].desc.slice(0, 90)}…</p>
              <span className="svc-side-read">Read more</span>
            </div>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="svc-dots" role="tablist" aria-label="Service navigation">
          {SERVICES.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to ${s.title}`}
              className={`svc-dot ${i === active ? 'active' : ''}`}
              onClick={() => { setDir(i > active ? 'next' : 'prev'); setActive(i); }}
              style={{ '--dot-color': SERVICES[i].color }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
