# Prism Lab — AI Solutions & Automation Studio

Prism Lab is a modern, premium, minimalist static portfolio website for an AI solutions and automation startup helping businesses use artificial intelligence, intelligent workflows, and automation to eliminate manual work, improve productivity, and build smarter operations.

---

## 🌟 Core Brand Positioning

> **Prism Lab builds practical AI solutions and automations that turn repetitive work into intelligent workflows.**

- **LinkedIn:** [linkedin.com/in/prism-lab-a10471423/](https://www.linkedin.com/in/prism-lab-a10471423/)
- **Contact:** `prismlab.solutions.ai@gmail.com`

---

## 🛠 Tech Stack

- **Framework:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS v4 + Custom Dark-First Theme System
- **Icons:** Lucide React
- **Animations:** Lightweight CSS keyframes + Motion
- **Architecture:** 100% Static Frontend (Zero backend, Zero database, Zero authentication)
- **Deployment:** Optimized for 1-click deployment on **Vercel**, Cloud Run, or GitHub Pages.

---

## 📁 Project Structure

```
├── index.html                 # Main entry point with SEO, OpenGraph tags & fonts
├── metadata.json              # Applet metadata
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
├── src/
│   ├── main.tsx               # React DOM bootstrap
│   ├── App.tsx                # Main container integrating all sections
│   ├── index.css              # Tailwind styling, custom glow utilities & keyframes
│   ├── types.ts               # Shared TypeScript data interfaces
│   ├── data/
│   │   └── siteData.ts        # Content, solutions, process steps & stack layers
│   └── components/
│       ├── Navbar.tsx         # Sticky transparent glass navigation
│       ├── Hero.tsx           # Interactive Prism light refraction visualizer
│       ├── TrustStrip.tsx     # Value statement & 4 compact benefit cards
│       ├── WhatWeDo.tsx       # 4 core capability cards with interactive checklist
│       ├── AutomationShowcase.tsx # Live 5-stage pipeline telemetry simulator
│       ├── SolutionsGrid.tsx  # 6 targeted solution areas + CTA banner
│       ├── HowWeWork.tsx      # 4-stage execution timeline & deliverables
│       ├── WhyPrismLab.tsx    # 4 engineering differentiators
│       ├── BeforeAfterInteractive.tsx # Interactive Before ↔ After comparator
│       ├── IntelligenceStack.tsx  # Interactive 6-layer architecture visualizer
│       ├── AboutPrismLab.tsx  # Studio positioning & values
│       ├── CtaSection.tsx     # Ambient light refraction CTA banner
│       ├── ContactSection.tsx # Static email builder & mailto generator
│       └── Footer.tsx         # Brand links, legal & copyright
```

---

## 🚀 Getting Started Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```
This compiles the static production assets into the `dist/` directory.

---

## 🚢 Direct Deployment to Vercel

Because this is a standard static frontend application, deploying to Vercel takes less than a minute:

### Option A: Using the Vercel CLI
1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```
2. Run the deployment command from the project root:
   ```bash
   vercel
   ```
3. Follow the CLI prompts to link and deploy your project.

### Option B: Deploying via GitHub & Vercel Dashboard
1. Push this repository to your GitHub account.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Select **Vite** as the Framework Preset (Vercel auto-detects this).
5. Build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
6. Click **Deploy**.

---

## 🔒 Security & Privacy

This website is a purely static client-side application. No private API keys or client data are stored or transmitted to external servers. Inquiries from the contact section directly trigger the client's email software via standardized `mailto:` protocol.
