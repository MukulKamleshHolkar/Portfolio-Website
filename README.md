# Mukul Holkar — Portfolio

Personal portfolio website built with **React 18 + Vite + Material UI v5**.

---

## 🗂 Folder Structure

```
portfolio-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar/       → Fixed AppBar, dark/light toggle, hamburger drawer
│   │   ├── Hero/         → Full-viewport hero, typing effect, code card, stats
│   │   ├── About/        → Bio, contact info, education timeline
│   │   ├── Skills/       → 4 category cards with MUI Chip tags
│   │   ├── Experience/   → Timeline layout with role cards
│   │   ├── Projects/     → 2-column project cards with tech chips
│   │   ├── Contact/      → Validated MUI form + Snackbar feedback
│   │   └── Footer/       → Copyright, socials, back-to-top
│   ├── hooks/
│   │   ├── useTyping.js        → Typewriter animation hook
│   │   └── useScrollReveal.js  → IntersectionObserver reveal hook
│   ├── theme/
│   │   └── index.js     → Custom MUI darkTheme + lightTheme
│   ├── App.jsx           → Root: ThemeProvider, mode state, all sections
│   └── main.jsx          → ReactDOM entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
```

Output goes to `/dist` — drop it on any static host (Netlify, Vercel, GitHub Pages).

### 4. Preview production build

```bash
npm run preview
```

---

## 🛠 Tech Stack

| Layer        | Technology                     |
|--------------|-------------------------------|
| Framework    | React 18 (functional + hooks) |
| Build tool   | Vite 5                        |
| UI library   | Material UI v5 (MUI)          |
| Styling      | MUI `sx` prop + `CssBaseline` |
| State        | React `useState`, `useMemo`   |
| Animations   | CSS keyframes + custom hooks  |
| Icons        | `@mui/icons-material`         |
| Font         | Inter (Google Fonts)          |

---

## 🎨 Features

- ✅ Dark & Light mode toggle (MUI ThemeProvider)
- ✅ Fully responsive — Mobile / Tablet / Laptop / Desktop
- ✅ Typing animation (custom `useTyping` hook)
- ✅ Scroll-reveal animations (custom `useScrollReveal` hook)
- ✅ Smooth scroll navigation with active link tracking
- ✅ Mobile hamburger menu with MUI Drawer
- ✅ Contact form with validation + MUI Snackbar feedback
- ✅ SEO meta tags in `index.html`
- ✅ Modular, reusable components

---

## 📄 Customization

- **Resume data** → Edit arrays in each component (`EXPERIENCE`, `PROJECTS`, `SKILLS`, etc.)
- **Theme colors** → Edit `src/theme/index.js` (`primary.main` for accent color)
- **Personal info** → Update `Hero.jsx`, `About.jsx`, `Contact.jsx`

---

© 2025 Mukul Holkar
