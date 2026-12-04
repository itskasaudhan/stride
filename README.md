<div align="center">

# 👟 STRIDE

### Run your own way

A creative one-page sneaker store built with React and Tailwind CSS

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-ff5a1f?style=for-the-badge)](https://stride-gules-rho.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧭 Smart navbar | Glass-style bar that underlines the section you're viewing |
| 🚀 Animated hero | Floating sneaker with a synced shadow |
| 🛍️ Product listing | 8 products with images, prices and Add to Cart buttons |
| 🛒 Cart drawer | Change quantity, remove items and see the live total |
| 💾 Persistent cart | Saved in localStorage, so it survives a refresh |
| 🔍 Search and filters | Search, filter by category and sort by price |
| 🎨 Creative footer | Crossing marquee tapes and a cursor spotlight effect |
| 📱 Responsive | Adapts to mobile, tablet and desktop |

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx        # logo, navigation, cart button
│   ├── Hero.jsx          # animated landing section
│   ├── FilterBar.jsx     # categories, search, sort
│   ├── ProductGrid.jsx   # filtering logic and layout
│   ├── ProductCard.jsx   # single product
│   ├── CartDrawer.jsx    # sliding cart
│   └── Footer.jsx        # newsletter and links
├── data/
│   └── products.jsx      # product list
├── hooks/
│   └── useCart.js        # cart logic and persistence
├── App.jsx
└── index.css             # theme and animations
```

## ⚙️ Run Locally

```bash
git clone https://github.com/itskasaudhan/stride.git
cd stride
npm install
npm run dev
```

## 💡 Highlights

- Reusable components with a clear separation of UI, data and logic
- Custom `useCart` hook for all cart operations
- Filtered products are derived during render, not duplicated in state
- Animations built with Tailwind and CSS, without an animation library

## 📝 Notes

This is a front-end demo, so checkout and newsletter signup don't send any data. Product images were created or edited using Gemini.

---

<div align="center">

Made by **Pawan**

</div>
