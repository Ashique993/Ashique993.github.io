# Ashiq — AI Engineer Portfolio (Awwwards-Grade Architecture)

An unadorned, performance-first personal portfolio engineered to Awwwards jury standards. Built with Vite, vanilla JavaScript ES modules, GSAP, and Lenis smooth scrolling.

## 1. Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Local Development
```bash
npm install
npm run dev
```
Visit `http://localhost:5173/` in your browser.

### Production Build
```bash
npm run build
```
The compiled static multi-page website will output to the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 2. Content Editing & [FILL] Slots

All textual facts and case study parameters are isolated in:
```
src/content/site.json
```
Edit this single JSON file to update links, case study outcomes, and contact details without touching any templates or animation code.

### Image Slots
Real screenshots can be placed in:
- `public/images/projects/healthcare-assistant/`
- `public/images/projects/travel-chatbot/`
- `public/images/projects/gps-travel-alert/`
- `public/images/projects/this-site/`

---

## 3. Architecture & Technical Decisions

- **Multi-Page Static (MPA):** Every route (`/`, `/work/`, `/about/`, `/contact/`, plus individual case studies) renders real, complete semantic HTML for clean search engine indexing and zero client-side hydration penalty.
- **Lenis + GSAP Synchronized Ticker:** A single shared Lenis smooth scroll instance is bound directly to `gsap.ticker`, ensuring jitter-free, 60fps scroll-linked route tracking.
- **Accessible Motion Degradation:** Fully honors `prefers-reduced-motion`. When reduced motion is requested (or toggled via the footer button), Lenis is disabled, page transitions bypass the curtain overlay, and the wayfinding route line renders statically.
- **Self-Hosted Typography:** Uses `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans`, eliminating external third-party render-blocking CDN requests.

---

## 4. Deployment (GitHub Pages)

A GitHub Actions workflow is preconfigured in `.github/workflows/deploy.yml`:
1. Push your repository to GitHub.
2. Under **Settings > Pages**, choose **GitHub Actions** as the build and deployment source.
3. Every commit to `main` will build and publish the site automatically.
