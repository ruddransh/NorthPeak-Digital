# NorthPeak Digital — Premium Agency Website

A production-quality, one-page agency website built with **React**, **Vite**, and **Tailwind CSS v4**. Designed to feel comparable to modern SaaS websites like Vercel, Linear, Framer, and Stripe.

---

## 🚀 Live Demo

> Deploy to Vercel or GitHub Pages (instructions below)

---

## ✨ Features

### Design
- Premium dark-mode UI with soft gradients and glassmorphism
- Animated gradient hero with floating stat cards
- Custom Inter variable font for crisp typography
- Elegant hover animations and micro-interactions
- Responsive at 360px, 768px, 1024px, and 1440px

### Sections
1. **Sticky Navigation** — blur on scroll, mobile hamburger, smooth scrolling
2. **Hero** — animated headline, CTAs, floating dashboard mockup, social proof
3. **Services** — 6 animated service cards with hover effects
4. **Results** — animated counters triggered by Intersection Observer
5. **Testimonials** — glassmorphism cards with star ratings
6. **Pricing** — 3-tier pricing with featured highlight
7. **FAQ** — smooth accordion with animation
8. **CTA Banner** — full-width with gradient and grid pattern
9. **Contact Form** — full client-side validation, success state
10. **Footer** — full nav, social links, training attribution

### Technical
- Scroll progress indicator
- Back-to-top button
- Dark/light mode toggle (persisted in localStorage)
- Loading animation
- Intersection Observer for scroll-triggered animations
- Animated counters (requestAnimationFrame, ease-out-expo)
- Full SEO meta tags, Open Graph, Twitter Cards
- Semantic HTML5 (`<header>`, `<nav>`, `<section>`, `<footer>`)
- ARIA labels, roles, and keyboard navigation
- `robots.txt` and `sitemap.xml`

---

## 🛠 Tech Stack

| Technology    | Version  | Purpose                        |
|---------------|----------|--------------------------------|
| React         | 19       | UI component framework         |
| Vite          | 7        | Build tool & dev server        |
| TypeScript    | 5.9      | Type safety                    |
| Tailwind CSS  | 4        | Utility CSS (minimal usage)    |
| Custom CSS    | —        | Full design system             |
| Inter Font    | Variable | Typography via Google Fonts    |

---

## 📁 Project Structure

```
northpeak-digital/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       ├── hero-dashboard.png
│       ├── avatar-1.jpg
│       ├── avatar-2.jpg
│       └── avatar-3.jpg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Results.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTABanner.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── FloatingUI.tsx
│   ├── hooks/
│   │   ├── useIntersectionObserver.ts
│   │   └── useCounter.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/northpeak-digital.git
cd northpeak-digital

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the site.

### Build for Production

```bash
npm run build
```

The optimised output will be in the `dist/` folder.

---

## 🌐 Deployment

### Deploy to Vercel (Recommended — 1 minute)

1. Push your code to a GitHub repository
2. Visit [vercel.com](https://vercel.com) and click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**
5. Your site is live at `https://your-project.vercel.app`

**Or via Vercel CLI:**
```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

1. Install the GitHub Pages plugin:
```bash
npm install -D gh-pages
```

2. Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Add base path to `vite.config.ts`:
```ts
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in your repo: **Settings → Pages → Source: gh-pages branch**

---

## 🎨 Customisation

### Colour Palette
All design tokens are in `src/index.css`:
```css
:root {
  --color-bg:        #0F172A;  /* Background */
  --color-card:      #1E293B;  /* Card background */
  --color-primary:   #6366F1;  /* Indigo accent */
  --color-secondary: #22C55E;  /* Green accent */
  --color-text:      #F8FAFC;  /* Primary text */
  --color-muted:     #94A3B8;  /* Secondary text */
}
```

### Content
- **Services:** Edit `src/components/Services.tsx` → `SERVICES` array
- **Testimonials:** Edit `src/components/Testimonials.tsx` → `TESTIMONIALS` array
- **Pricing:** Edit `src/components/Pricing.tsx` → `PLANS` array
- **FAQ:** Edit `src/components/FAQ.tsx` → `FAQS` array
- **Stats:** Edit `src/components/Results.tsx` → `STATS` array

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels and roles throughout
- Keyboard navigable (Tab, Enter, Escape for mobile menu)
- Focus-visible indicators for all interactive elements
- Screen reader announcements for form submission and counters
- High contrast ratio (WCAG AA compliant)
- Alt text for all images

---

## 🔍 SEO

- Descriptive `<title>` and `<meta name="description">`
- Open Graph tags for social sharing
- Twitter Card meta tags
- Canonical URL tag
- `robots.txt` allowing full indexing
- `sitemap.xml` for search engine discovery
- Semantic heading hierarchy (H1 → H2 → H3)
- Preconnect for Google Fonts (performance)

---

## 🤖 AI Usage Statement

This project was developed with AI assistance (Claude by Anthropic) used for:

- **Brainstorming** — Generating initial structure ideas, section layouts, and UX patterns inspired by premium SaaS products like Vercel, Linear, and Framer
- **UI Refinement** — Suggesting animation easing curves, glassmorphism implementations, and gradient compositions
- **Code Optimisation** — Improving TypeScript typings, React hook implementations, and CSS animation performance

**However**, all final design decisions were made by the developer, including:
- The complete colour system and visual language
- Every typographic choice and spacing decision  
- Component architecture and code organisation
- Layout structure and responsive breakpoints
- Animation timing, easing, and interaction design
- Accessibility implementation and ARIA patterns
- Content copywriting for all sections

AI served as a senior collaborator and sounding board — all code was reviewed, understood, tested, and customised before inclusion.

---

## 📄 Licence

MIT — Free to use for personal and commercial projects.

---

## 👤 Author

Built with ❤️ for the **Digital Heroes Training Task**  
[digitalheroesco.com](https://digitalheroesco.com)
