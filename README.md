# Eco-Mart — Premium E-Commerce Store

A pixel-perfect, fully responsive e-commerce frontend built with **React.js**, **Bootstrap 5**, and custom **CSS3**.

---

## Tech Stack

| Technology     | Usage                              |
|----------------|------------------------------------|
| React 19       | Component-based UI                 |
| Bootstrap 5    | Grid, utilities, responsive layout |
| CSS3           | Custom styles, animations          |
| Vite           | Build tool & dev server            |
| react-icons    | Icon library (Fi, Fa sets)         |

> ⚠️ Tailwind CSS is **not** used.

---

## Folder Structure

```
src/
├── assets/              # Images, icons, category PNGs
│   └── categories/
├── components/
│   ├── layout/          # Header, Footer, TopBar
│   ├── sections/        # Page sections (Hero, FlashSales, etc.)
│   └── ui/              # Reusable components (ProductCard, CartDrawer, etc.)
├── data/
│   └── products.js      # Static product & category data
├── App.jsx              # Root component with global state
├── App.css
├── index.css            # CSS variables, global reset
└── main.jsx
```

---

## Sections Implemented

| Section              | Status |
|----------------------|--------|
| TopBar               | ✅     |
| Header / Navigation  | ✅     |
| Hero Banner          | ✅     |
| Flash Sales          | ✅     |
| Browse By Category   | ✅     |
| Best Selling         | ✅     |
| Promo Banner         | ✅     |
| Explore Products     | ✅     |
| New Arrival          | ✅     |
| Trust Badges         | ✅     |
| Footer               | ✅     |

---

## Features

- ✅ Pixel-perfect Figma implementation
- ✅ Fully responsive — Mobile, Tablet & Desktop
- ✅ Live cart with slide-in CartDrawer
- ✅ Live wishlist with WishlistDrawer
- ✅ Countdown timer (bar & circle variants)
- ✅ Product cards with Add to Cart & Wishlist toggle
- ✅ Category filter with active state
- ✅ Sticky header with mobile hamburger menu
- ✅ Scroll-to-top button
- ✅ Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<address>`)
- ✅ ARIA labels for accessibility

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.
