# Grafterr Landing Page

A pixel-perfect, fully responsive landing page for Grafterr — a restaurant technology platform.

## Chosen Stack

**Option B: React**

- React 18 (functional components + hooks)
- CSS Modules (scoped per component, no Tailwind/Bootstrap)
- Vite (build tool)

---

## Setup Instructions

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Install & Run

```bash
# Clone the repo
git clone <your-repo-url>
cd grafterr-landing

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## File Structure

```
grafterr-landing/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   └── images/
│       └── (product images and logo)
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── ui/
    │   │   ├── GradientText.jsx
    │   │   ├── GradientText.module.css
    │   │   ├── GradientButton.jsx
    │   │   ├── GradientButton.module.css
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductCard.module.css
    │   │   ├── Carousel.jsx
    │   │   ├── Carousel.module.css
    │   │   ├── FloatingShape.jsx
    │   │   ├── FloatingShape.module.css
    │   │   ├── Skeleton.jsx
    │   │   └── Skeleton.module.css
    │   └── sections/
    │       ├── Navbar.jsx
    │       ├── Navbar.module.css
    │       ├── HeroSection.jsx
    │       ├── HeroSection.module.css
    │       ├── FeaturesSection.jsx
    │       └── FeaturesSection.module.css
    ├── hooks/
    │   ├── useContent.js
    │   └── useCarousel.js
    ├── services/
    │   └── api.js
    ├── data/
    │   └── content.json
    └── styles/
        ├── variables.css
        └── global.css
```

---

## Explanation of Approach

### Architecture

All content is loaded dynamically from `src/data/content.json` via a simulated API layer (`src/services/api.js`). The API functions introduce a 1000–1500ms random delay using `setTimeout` to simulate a real network fetch. No text is hardcoded in JSX.

### Custom Hooks

- **`useContent(fetchFn)`** — Generic data-fetching hook that manages `loading`, `error`, and `data` state with a `retry` callback.
- **`useCarousel(totalItems, itemsPerView)`** — Encapsulates carousel state: current index, prev/next navigation, boundary detection, and touch event handlers for mobile swipe.

### Component Composition

Small, single-responsibility UI primitives (`GradientText`, `GradientButton`, `FloatingShape`, `Skeleton`, `ProductCard`, `Carousel`) are composed into section-level components (`HeroSection`, `FeaturesSection`, `Navbar`).

### Carousel

- Responsive: 3 items on desktop (≥1024px), 2 on tablet (640–1023px), 1 on mobile (<640px)
- Arrow navigation with boundary disabling
- Touch swipe (50px threshold) for mobile
- Smooth 300ms cubic-bezier transform transition

### Loading States

CSS-only shimmer skeleton animations display while data is loading. Content fades in via CSS `animation: fadeUp` after load. Each section manages its own loading/error state independently.

### Design

- Dark theme with deep navy background (`#0a0f1a`)
- Brand gradient: `linear-gradient(90deg, #3B82F6, #F97316)` (blue → orange)
- Teal (`#2DD4BF`) and coral (`#FB923C`) floating decorative shapes with CSS keyframe animations
- Typography: Syne (display/headings) + DM Sans (body) — loaded from Google Fonts
- Fully responsive from 375px mobile to 1440px desktop

### Assumptions

1. Since the Figma file required authentication, the design was implemented based on the detailed visual specifications in the PDF (gradient values, shape colors, layout structure).
2. No third-party image assets were available; product cards use inline SVG icons instead.
3. Navigation fetches independently from hero and features, allowing each section to load/fail independently.

---

## Screenshots

> Add screenshots here after running the project locally.

| Section | Desktop | Mobile |
|---------|---------|--------|
| Hero | _(screenshot)_ | _(screenshot)_ |
| Features | _(screenshot)_ | _(screenshot)_ |

---

## Live URL

> Add your Vercel / Netlify URL here after deployment.

---

## Deployment

**Vercel (recommended):**
1. Push to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Framework preset: Vite — deploy

**Netlify:**
1. Push to GitHub
2. New site → connect repo
3. Build command: `npm run build`, publish directory: `dist`
