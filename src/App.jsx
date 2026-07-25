/* ============================================================
   NORTHPEAK DIGITAL — Main App Component
   One-page premium agency website
   ============================================================ */

// Layout
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

// Sections
import Hero         from './components/Hero';
import TrustedBy    from './components/TrustedBy';
import Services     from './components/Services';
import Results      from './components/Results';
import Testimonials from './components/Testimonials';
import Pricing      from './components/Pricing';
import FAQ          from './components/FAQ';
import CTABanner    from './components/CTABanner';
import Contact      from './components/Contact';

// Floating UI elements
import {
  ScrollProgress,
  BackToTop,
  LoadingScreen,
} from './components/FloatingUI';

export default function App() {
  return (
    <>
      {/* ── Skip to main content (accessibility) ── */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ── Loading animation ── */}
      <LoadingScreen />

      {/* ── Scroll progress indicator ── */}
      <ScrollProgress />

      {/* ── Sticky navigation ── */}
      <Navbar />

      {/* ── Main content ── */}
      <main id="main-content">
        {/* 1. Hero */}
        <Hero />

        {/* 1b. Trusted By logos */}
        <TrustedBy />

        {/* 2. Services */}
        <Services />

        {/* 3. Results / Stats */}
        <Results />

        {/* 4. Testimonials */}
        <Testimonials />

        {/* 5. Pricing */}
        <Pricing />

        {/* 6. FAQ */}
        <FAQ />

        {/* 7. CTA Banner */}
        <CTABanner />

        {/* 8. Contact Form */}
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Floating action buttons ── */}
      <BackToTop />
    </>
  );
}
