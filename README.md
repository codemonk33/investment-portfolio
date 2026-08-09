# Resurgo Capital — Private Wealth Advisory & Investment Guidance

[![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

An ultra-premium, institutional-grade web platform built for **Resurgo Capital** (formerly Sahard Investment Advisory), an independent private wealth advisory firm based in Pune, India. 

The website communicates **Trust**, **Wealth Preservation**, **Research-Driven Alpha**, and **Institutional Credibility** through a bespoke design system featuring dual Light and Dark modes, interactive financial growth models, and editorial serif typography.

---

## 🌟 Key Features

### 1. Ultra-Premium Editorial Hero Experience
- **Editorial Typography**: Styled with `Cormorant Garamond` serif headlines paired with metallic gold accents (`capital.`, `future.`).
- **Interactive Capital Architecture Visualization**: Smooth SVG trajectory curve displaying strategic milestones (*Foundations*, *Strategy*, *Growth*, *Preservation*).
- **Integrated Analytical Metric Cards**: Floating indicators for *Alpha Allocation (+14.8% CAGR)* and *Fiduciary Benchmark (Sharpe Ratio 1.84)* crafted with multi-layered surface materials and micro-borders.
- **Institutional Trust Strip**: Highlighting core fiduciary pillars (*Independent Fiduciary*, *Research-Driven Alpha*, *Long-Term Horizon*).

### 2. Dual-Theme Material System
- **Dark Mode**: Deep private-bank atmosphere (`#050811` to `#0c1422` midnight onyx/navy foundation), high-contrast white typography, champagne gold highlights, and low-key atmospheric lighting.
- **Light Mode**: Luxury private wealth editorial presentation (warm alabaster `#fbfcfd` foundation, deep navy typography `hsl(220, 50%, 12%)`, delicate gold accents, crisp card surfaces with soft drop shadows).
- **Dynamic Navbar Contrast**: Navigation links, logos, and theme toggle buttons dynamically adapt color contrast based on the active theme.

### 3. Interactive Wealth Tools & Calculators
- **SIP & Wealth Growth Calculator**: Real-time client-side calculation for projected wealth growth based on monthly contribution, expected returns, and tenure.
- **WhatsApp Consultation Integration**: Instant 1-click private consultation booking via pre-filled WhatsApp links.

### 4. Fully Responsive & Accessible Architecture
- Fluid responsiveness tested across Desktop (1440px+), Tablet (1024px), Mobile (768px), and Small Mobile (360px–480px).
- Strict adherence to `prefers-reduced-motion` and keyboard accessibility standards.

---

## 📁 Project Structure

```
sahard_pune/
├── css/
│   └── style.css                 # Master Design System, CSS Tokens & Theme Styles
├── js/
│   └── main.js                   # Interactivity, Theme Switcher, Lerp Parallax & Calculators
├── index.html                    # Main Landing Page (Hero, About, Services, Calculator, Contact)
├── mutual-fund-advisory.html     # Service: Mutual Fund Advisory & Selection
├── portfolio-review.html         # Service: Portfolio Review & Health Check
├── sip-planning.html             # Service: Systematic Investment Planning (SIP)
├── retirement-planning.html      # Service: Retirement Planning & Wealth Preservation
├── equity-investment-guidance.html # Service: Equity Investment Guidance
├── alternative-investment-funds.html # Service: AIF & Portfolio Management Services (PMS)
├── wealth-creation-strategies.html # Service: Customized Wealth Creation Strategies
├── goal-based-planning.html     # Service: Goal-Based Investment Planning
├── risk-profiling.html           # Service: Comprehensive Risk Profiling
├── market-research.html          # Service: Proprietary Market & Equity Research
├── investment-education.html     # Service: Investor Education & Literacy
├── capital-market-training.html  # Service: Capital Market Training & Workshops
├── privacy.html                  # Legal: Privacy Policy
├── terms.html                    # Legal: Terms of Service
├── disclaimer.html               # Legal: Regulatory Disclaimer & Disclosures
├── vite.config.js                # Vite Multi-Page Build Configuration
├── package.json                  # Dependencies and NPM Scripts
└── README.md                     # Project Documentation
```

---

## 🛠️ Technology Stack

- **Core Logic**: Vanilla HTML5, ES6+ JavaScript.
- **Styling**: Vanilla CSS3 using CSS Custom Properties (Design Tokens), Flexbox, CSS Grid, clamp() fluid typography, and glassmorphic backdrop filters.
- **Build Tool / Dev Server**: [Vite](https://vitejs.dev/) v6.0+.
- **Fonts**: Google Fonts (`Cormorant Garamond` serif for luxury headlines, `Outfit` / `Inter` sans-serif for clean interface legibility).

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or higher) installed on your system.

### Installation

1. Clone or open the repository directory:
   ```bash
   cd sahard_pune
   ```

2. Install development dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the Vite local development server:
```bash
npm run dev
```
The application will launch automatically at `http://localhost:3000/`.

---

## 📦 Building for Production

To create a production-ready, minified bundle in the `dist/` directory:

```bash
npm run build
```

To preview the built production bundle locally:

```bash
npm run preview
```

---

## 🎨 Design System & Customization

The design system is powered by CSS Custom Properties defined in `css/style.css`:

```css
:root {
  /* Resurgo Brand Palette */
  --gold: hsl(43, 85%, 52%);
  --gold-muted: hsl(43, 60%, 42%);
  --navy: hsl(220, 50%, 12%);
  
  /* Hero Light Tokens */
  --hero-bg: radial-gradient(ellipse 90% 80% at 75% 30%, hsla(43, 70%, 88%, 0.35), transparent 60%), ...;
  --hero-text-color: hsl(220, 50%, 12%);
  --hero-card-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(246, 248, 252, 0.90) 100%);
}

[data-theme="dark"] {
  /* Hero Dark Tokens */
  --hero-bg: radial-gradient(ellipse 85% 75% at 75% 35%, hsla(43, 70%, 48%, 0.05), transparent 60%), ...;
  --hero-text-color: #ffffff;
  --hero-card-bg: linear-gradient(145deg, rgba(14, 22, 36, 0.88) 0%, rgba(10, 16, 26, 0.84) 100%);
}
```

---

## 📄 License & Ownership

© 2026 **Resurgo Capital**. All Rights Reserved.  
*Independent Private Wealth Advisory & Institutional Investment Research.*
