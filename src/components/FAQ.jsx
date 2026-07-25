import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   FAQ SECTION — 2-column layout: sticky heading left, accordion right
   ============================================================ */
const FAQS = [
  {
    question: 'How long does a typical project take?',
    answer:
      'Project timelines vary based on scope and complexity. A Starter website typically takes 2–3 weeks. Growth projects run 4–8 weeks. Enterprise engagements are scoped individually but generally range from 8–16 weeks. We\'ll provide a detailed timeline during your strategy call, and we always respect deadlines.',
  },
  {
    question: 'Do I need to provide content, or can you help with that?',
    answer:
      'We offer full copywriting and content strategy as an add-on service. For best results, we recommend collaborating — you bring the brand knowledge, we bring the conversion-focused writing expertise. We can also work with existing content, refine it, and optimise it for SEO.',
  },
  {
    question: 'What happens after the website is launched?',
    answer:
      'Every project includes a post-launch support period (1–12 months depending on your plan). We monitor performance, fix any issues, and provide training so your team feels confident managing the site. Growth and Enterprise clients get priority support with guaranteed response times.',
  },
  {
    question: 'Can you work with our existing brand and design guidelines?',
    answer:
      'Absolutely. We regularly work within established brand systems and can adapt to existing style guides, component libraries, and design tokens. Alternatively, if you need a full brand refresh, our design team can handle that as part of the engagement.',
  },
  {
    question: 'Do you offer ongoing SEO and digital marketing services?',
    answer:
      'Yes — SEO is not a one-time activity. We offer monthly retainer packages that include technical SEO maintenance, content creation, link building, and performance reporting. Many clients start with a website project and then retain us for ongoing growth marketing.',
  },
  {
    question: 'How do payments and contracts work?',
    answer:
      'We typically split projects into two milestones: 50% upfront to kick off, and 50% upon completion before final handover. All projects are covered by a clear Statement of Work, and you retain full ownership of all deliverables. No lock-in contracts for retainer services — just month-to-month.',
  },
];

function FAQAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const id = `faq-answer-${index}`;

  return (
    <div
      ref={ref}
      className={`faq-item ${isOpen ? 'open' : ''} fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <button
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        id={`faq-q-${index}`}
      >
        <span>{item.question}</span>
        <span className="faq-icon" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6h8M6 2v8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>

      <div
        className="faq-answer"
        id={id}
        role="region"
        aria-labelledby={`faq-q-${index}`}
        aria-hidden={!isOpen}
      >
        <div className="faq-answer-inner">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const { ref: leftRef,  isVisible: leftVisible  } = useIntersectionObserver();
  const { ref: rightRef, isVisible: rightVisible } = useIntersectionObserver({ threshold: 0.1 });

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-layout">

          {/* ── Left column: sticky heading ── */}
          <div
            ref={leftRef}
            className={`faq-left fade-in-left ${leftVisible ? 'visible' : ''}`}
          >
            <div className="section-label" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <circle cx="6" cy="6" r="3"/>
              </svg>
              Got Questions?
            </div>

            <h2 id="faq-heading" className="section-title" style={{ textAlign: 'left', maxWidth: '340px' }}>
              Frequently asked{' '}
              <span className="gradient-text">questions</span>
            </h2>

            <p className="section-subtitle" style={{ textAlign: 'left', marginBottom: '32px' }}>
              Everything you need to know before taking the leap.
            </p>

            {/* "Ask us" card */}
            <div className="faq-ask-card">
              <div className="faq-ask-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
              </div>
              <div>
                <div className="faq-ask-title">Still have questions?</div>
                <div className="faq-ask-sub">We're here to help.</div>
              </div>
              <button
                className="faq-ask-btn"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Ask us directly via the contact form"
              >
                Ask us directly →
              </button>
            </div>

            {/* Decorative stat */}
            <div className="faq-stat">
              <span className="faq-stat-num">24h</span>
              <span className="faq-stat-label">Average response time</span>
            </div>
          </div>

          {/* ── Right column: accordion ── */}
          <div
            ref={rightRef}
            className={`faq-right fade-in-right ${rightVisible ? 'visible' : ''}`}
            role="region"
            aria-label="Frequently asked questions"
          >
            <div className="faq-list">
              {FAQS.map((item, i) => (
                <FAQAccordionItem
                  key={item.question}
                  item={item}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => handleToggle(i)}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
