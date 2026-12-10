# ViziSwap — Official Landing Page

A modern, responsive React.js landing page built for **ViziSwap**, an offline-first digital business card Android application by **OrganiMind**.

- **Live Demo:** - https://viziswap-landing.vercel.app/
- **Android App (Closed Testing):** [Google Play Store](https://play.google.com/store/apps/details?id=com.viziswap.app)

---

## Highlights & Sections

1. **Sticky Navigation with Scroll Progress:** Glassmorphic navbar with smooth section scrolling, a mobile drawer menu, and a Framer Motion scroll-progress indicator.
2. **Interactive Hero Preview:** Live **My Card ↔ Send My Card (QR)** toggle modeled directly on ViziSwap’s actual UI—featuring a `Local only` privacy badge, subtle card hover sheen, animated QR viewfinder scan beam, and one-click link copy.
3. **Why ViziSwap (About):** Clear problem-vs-solution breakdown highlighting offline-first usage, local data ownership, and two-tap speed.
4. **Key Features Grid:** Six core capabilities grounded in ViziSwap v1.0.0—Offline QR Exchange, Zero Mandatory Sign-Up, Camera + Gallery Scanning, Full-Screen & Exportable QR, Offline Searchable Contacts, and Optional Public Card Links (`viziswap.com/c/...`).
5. **How It Works:** Step-by-step 3-stage onboarding flow plus an optional remote-publishing callout.
6. **Interactive App Showcase:** Realistic Android device frame showcasing six real ViziSwap v1.0.0 screenshots (`Home`, `My Card`, `Send QR`, `Scanner`, `Contacts`, `Settings/Privacy`) with tab selection, arrow controls, and pagination dots.
7. **Download CTA & Footer:** High-contrast Play Store download banner, support contact (`viziswap9@gmail.com`), and clean brand attribution.

---

## Tech Stack

- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Linting:** Oxlint

---

## Project Structure

```text
src/
├── assets/screenshots/   # Real ViziSwap v1.0.0 Android app screenshots
├── components/           # Modular, reusable UI sections
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Features.jsx
│   ├── HowItWorks.jsx
│   ├── AppShowcase.jsx
│   ├── DownloadCTA.jsx
│   └── Footer.jsx
├── data/
│   └── content.js        # Centralized copy, links, and feature data
├── App.jsx
├── index.css
└── main.jsx
```

---

## Design & Development Decisions

- **Brand Consistency:** Extracted the color palette directly from ViziSwap’s mobile UI (`#F3F9FB` ice-mist canvas, `#0B819B` primary teal, `#E5F4F8` accent tint, `#4BB6E8` scanner cyan) so the web presence feels native to the app.
- **Separation of Data & UI:** Centralized copy, feature definitions, and external URLs inside `src/data/content.js` to keep components clean, readable, and easy to maintain.
- **Purposeful Micro-Interactions:** Used restrained Framer Motion transitions (scroll reveals, subtle card float, QR scan beam) that reinforce the product's core scanning experience without hurting readability or performance.
- **Mobile-First Responsiveness:** Built with responsive grid breakpoints and tested across mobile (`390px`), tablet (`768px`), and desktop (`1280px+`) viewports.

---

## Run Locally

```bash
git clone [https://github.com/Suwet-tech/viziswap-landing.git](https://github.com/Suwet-tech/viziswap-landing.git)
cd viziswap-landing
npm install
npm run dev
```