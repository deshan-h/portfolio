# Deshan Hettiarachchi | Portfolio

Personal developer portfolio highlighting full-stack web applications, database scaling milestones, and educational initiatives.

🔗 **Live Portfolio**: [https://deshan-h.github.io/portfolio](https://deshan-h.github.io/portfolio)

## Tech Stack

- **Frontend & Runtime**: React 19, Vite 8
- **Styling**: Tailwind CSS v4, Self-hosted Fontsource fonts
- **Animations & Icons**: Framer Motion (`LazyMotion`), Lucide React, React Icons
- **Testing & Quality**: Vitest, React Testing Library, ESLint
- **Analytics**: Microsoft Clarity (production-only)

## Project Structure

```text
scripts/
  compress-images.js     # Sharp WebP/image optimizer
  prerender.js           # Build-time static HTML prerendering
src/
  assets/                # Bundled WebP graphics
  components/
    common/              # Shared UI primitives (SectionHeader, BackToTop, ErrorBoundary)
    layout/              # Page chrome (Navbar, Footer)
    modals/              # Portal dialogs (CvModal, ProjectPreviewModal, PhotoLightbox)
    sections/            # Page sections (Hero, TechnicalArsenal, Experience, Projects, etc.)
  config/                # Environment mapping, navigation, site configuration
  data/                  # Domain-split portfolio content modules
  hooks/                 # Custom React hooks (useAccessibleModal, useActiveSection)
  utils/                 # Analytics & helpers
```

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20+) and `npm` installed.

### Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_CLARITY_ID` and your contact/profile URLs in `.env`.
3. For GitHub Actions deployment, add `VITE_CLARITY_ID` to **Settings → Secrets and variables → Actions → Variables**.

### Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Run lint & tests**:
   ```bash
   npm run lint && npm test
   ```
4. **Build & prerender for production**:
   ```bash
   npm run build
   ```
