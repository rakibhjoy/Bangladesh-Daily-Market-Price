# 🇧🇩 Bangladesh Daily Market Price | বাংলাদেশ দৈনিক বাজারদর

**A modern, government-style digital public service platform for daily retail and wholesale commodity price transparency across Bangladesh.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-006a4e?style=for-the-badge&logo=githubpages&logoColor=white)](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/)
[![Deploy to GitHub Pages](https://github.com/rakibhjoy/Bangladesh-Daily-Market-Price/actions/workflows/deploy.yml/badge.svg)](https://github.com/rakibhjoy/Bangladesh-Daily-Market-Price/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-18-20232a?style=flat&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4-646cff?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06b6d4?style=flat&logo=tailwindcss&logoColor=white)

### 🌐 Live Website
👉 **https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/**

> **Demo Data Notice:** All commodity prices, market records, announcements, and monitoring metrics shown in this frontend application are simulated **demo/mock data** for demonstration purposes and do not represent live official government market rates.

---

## 📌 Overview

**Bangladesh Daily Market Price (বাংলাদেশ দৈনিক বাজারদর)** enables citizens, market analysts, monitoring officers, and policymakers to track essential commodity prices across Bangladesh, compare markets to find affordable options, analyze historical price trends, and submit citizen price reports or overcharging complaints.

Designed with a clean **Green & White** national public-service identity (`#006a4e`), mobile-first layout, full **Bangla & English** bilingual support, and an **Elderly / Large Text Accessibility Mode**.

---

## ✨ Key Features

- **Bilingual Support (বাংলা / English):** Instant language switching across all pages, labels, categories, locations, currency formatting, and Bangla numeral conversion (`০-৯`).
- **Accessibility & Elderly Mode:** One-click Large Text mode in the header for readable, senior-friendly browsing.
- **Color-Coded Product Price Cards:** Card-first layout (with optional Table view toggle) highlighting price **increases in red** and price **decreases in green**, showing average, min/max, previous price, verification status, and quick **Compare Price** & **View Details** actions.
- **Cascading Location Selector:** Filter markets by **Division → District → Upazila → Market** across all 8 divisions of Bangladesh.
- **Market Comparison & Smart Shopping Basket:** Compare any product side-by-side across markets, identify the cheapest market, and calculate total basket costs.
- **Price Movement Analytics & Trend Charts:** Interactive Recharts visualizations for daily/weekly/monthly/yearly basket trends, price volatility, and top price movers.
- **Interactive Bangladesh Map:** React-Leaflet map with market markers, division/district filtering, and monitoring coverage indicators.
- **Downloadable Market Reports:** Export daily and analytical market reports to **CSV**, **Excel (`.xls`)**, or **Print / PDF**.
- **Citizen Portal:** Submit observed market prices, file overpricing complaints with tracking IDs, manage price alerts, and save favorite items.
- **Admin & Monitoring Dashboard (Simulated RBAC):** Role switcher, price entry with anomaly validation, verification queue, citizen submission review, complaint resolution, and audit logs.

---

## 🗺️ Pages & Live Links

| Page | Description | Live Link |
| :--- | :--- | :--- |
| **Home** | Hero search, daily KPIs, category chips, essential commodity cards, trends, cheapest market finder & map | [Open Home](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/) |
| **Market Prices** | Full filterable, sortable directory of retail & wholesale prices | [Open Prices](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/prices) |
| **Compare & Basket** | Side-by-side market price comparison & shopping basket calculator | [Open Compare](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/compare) |
| **Analytics** | Historical basket tracker, volatility charts & top gainers/losers | [Open Analytics](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/analytics) |
| **Bangladesh Map** | Interactive Leaflet map with division coverage breakdown | [Open Map](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/map) |
| **Reports** | Exportable CSV, Excel & printable government-style market reports | [Open Reports](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/reports) |
| **Citizen Portal** | Citizen price reporting, complaint submission, tracking & alerts | [Open Citizen Portal](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/citizen) |
| **Admin Dashboard** | Role-based monitoring console, verification queue & audit logs | [Open Admin](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/#/admin) |

---

## 🛒 Product Categories Covered

1. 🥬 **Vegetables (শাকসবজি)** — Potato, onion, tomato, eggplant, green chili, gourd, leafy greens & more
2. 🐟 **Fish (মাছ)** — Rui, Katla, Hilsa, Tilapia, Pangas, Koi, Pabda, shrimp & sea fish
3. 🍗 **Meat & Poultry (মাংস ও ডিম)** — Beef, mutton, broiler chicken, sonali chicken, duck & eggs
4. 🌾 **Rice & Grains (চাল ও শস্য)** — Miniket, Nazirshail, BR-28, coarse rice, wheat, atta & maida
5. 🫙 **Edible Oil & Fat (ভোজ্যতেল ও ঘি)** — Soybean oil, palm oil, mustard oil, ghee & butter
6. 🧂 **Grocery & Spices (মুদি ও মসলা)** — Lentils, chickpeas, sugar, salt, tea, spices & flour
7. 🥭 **Fruits (ফলমূল)** — Banana, mango, apple, orange, papaya, guava, watermelon & dates
8. 🥛 **Dairy (দুগ্ধজাত পণ্য)** — Liquid milk, powdered milk, curd & condensed milk
9. 🧼 **Household Essentials (গৃহস্থালি সামগ্রী)** — Soap, detergent, LP gas cylinder & hygiene essentials
10. 🎃 **Seasonal Commodities (মৌসুমি পণ্য)** — Winter vegetables, seasonal fruits & harvest specials
11. 🚢 **Imported Goods (আমদানিকৃত পণ্য)** — Imported onion, garlic, ginger, apples, dates & refined oil

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 4](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + [Lucide React Icons](https://lucide.dev/)
- **Routing:** [React Router v6](https://reactrouter.com/) (`HashRouter` for GitHub Pages compatibility)
- **Charts & Visualization:** [Recharts](https://recharts.org/)
- **Interactive Maps:** [Leaflet](https://leafletjs.com/) + [React-Leaflet](https://react-leaflet.js.org/)
- **CI/CD & Hosting:** [GitHub Actions](https://github.com/features/actions) + [GitHub Pages](https://pages.github.com/)

---

## 📁 Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy workflow
├── public/.nojekyll               # Prevents Jekyll processing on GitHub Pages
├── index.html                     # Entry HTML with Inter, Noto Sans Bengali & Leaflet CSS
├── vite.config.ts                 # Vite configuration (base: '/Bangladesh-Daily-Market-Price/')
├── tailwind.config.js             # Custom Bangladesh government green palette & theme
└── src/
    ├── App.tsx                    # HashRouter & route definitions
    ├── main.tsx                   # React 18 root mount
    ├── index.css                  # Tailwind directives, elderly mode & print styles
    ├── types/index.ts             # TypeScript interfaces & domain models
    ├── context/AppContext.tsx     # Global state (language, role, basket, records, audit logs)
    ├── data/
    │   ├── i18n.ts                # Bilingual EN/BN dictionary & currency/digit formatters
    │   ├── locations.ts           # Divisions, districts, upazilas & monitored markets
    │   ├── categories.ts          # 11 commodity categories
    │   ├── products.ts            # Essential commodity catalog & 7-day history
    │   └── mockMarketData.ts      # Generated market records, complaints & announcements
    ├── components/
    │   ├── layout/                # Header & Footer
    │   ├── market/                # ProductPriceCard & MarketPriceTable
    │   ├── map/                   # BangladeshMap (Leaflet)
    │   └── ui/                    # Badges & Cascading LocationSelector
    └── pages/                     # Home, Prices, Detail, Compare, Analytics, Map, Reports, Citizen, Admin
```

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js** 18+ (or 16+)
- **npm**

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/rakibhjoy/Bangladesh-Daily-Market-Price.git
cd Bangladesh-Daily-Market-Price

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

### Production Build & Preview

```bash
# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📦 Deployment (GitHub Pages)

This repository is configured with automated deployment via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Every push to `main` builds the Vite production bundle (`npm run build`) with `base: '/Bangladesh-Daily-Market-Price/'`.
2. GitHub Actions uploads `./dist` and deploys it directly to GitHub Pages.
3. Live URL: **https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/**

---

## 📄 Repository & Author

- **Repository:** [github.com/rakibhjoy/Bangladesh-Daily-Market-Price](https://github.com/rakibhjoy/Bangladesh-Daily-Market-Price)
- **Live Site:** [rakibhjoy.github.io/Bangladesh-Daily-Market-Price](https://rakibhjoy.github.io/Bangladesh-Daily-Market-Price/)

