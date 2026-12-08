# Prajwal AR — Personal Developer Portfolio

> Editorial-grade personal developer portfolio built with an **Obsidian & Champagne Gold** aesthetic, spring-physics micro-interactions, and a centralized data architecture.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Deploy%20URL-D4AF37?style=for-the-badge&logo=vercel&logoColor=0A0A0C)](#)
[![React](https://img.shields.io/badge/React-19-0A0A0C?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-0A0A0C?style=for-the-badge&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-0A0A0C?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-0A0A0C?style=for-the-badge&logo=framer&logoColor=F3E5AB)](https://www.framer.com/motion/)

---

## Design & Engineering Highlights

- **Obsidian & Champagne Gold Design System**: Deep obsidian canvas (`#0A0A0C`) paired with matte charcoal surfaces (`#121216`), hairline glass borders (`border-white/10`), warm champagne accents (`#D4AF37` / `#F3E5AB`), and a subtle SVG grain overlay.
- **Spring-Physics Custom Cursor** (`src/components/CustomCursor.jsx`): Desktop-only spotlight cursor built with Framer Motion `useMotionValue` and `useSpring`, featuring a crisp gold core dot and trailing aura ring that scales and illuminates over interactive elements.
- **Kinetic Typography & Mouse Parallax** (`src/components/Hero.jsx`): Split-portrait hero layout with a 2.8-second vertical slide/blur role rotator (`Full-Stack Developer` · `Microservices Architect` · `Cloud-Native Builder`) and subtle mouse-parallax depth on the portrait and radial backlight.
- **Sticky Stacking Project Card Deck** (`src/components/Projects.jsx`): Scroll-linked 3D card deck combining staggered CSS `sticky` offsets with Framer Motion `useScroll` and `useTransform` so incoming project cards glide over receding, subtly dimmed cards.
- **Centralized Data Architecture** (`src/data/portfolioData.js`): Single-file configuration for personal info, social links, resume/portrait paths, featured projects, and categorized tech stack badges.

---

## Project Structure

```text
.
├── public/
│   ├── about-portrait.png      # Secondary studio portrait for About section
│   ├── portrait.png            # Hero cutout portrait
│   ├── resume.pdf              # Resume PDF served at /resume.pdf
│   └── projects/
│       └── primehaven.png      # Flagship project preview image
├── src/
│   ├── components/
│   │   ├── About.jsx           # Two-column bio, Resume view/download CTAs & focus cards
│   │   ├── Contact.jsx         # Copy-to-clipboard email action, toast & 3-column footer
│   │   ├── CustomCursor.jsx    # Spring-physics champagne spotlight cursor
│   │   ├── Hero.jsx            # Split-typography hero with kinetic role rotator & parallax
│   │   ├── Navbar.jsx          # Sticky glassmorphism nav with active section indicator
│   │   ├── Projects.jsx        # Sticky stacking project card deck
│   │   └── Skills.jsx          # Categorized engineering toolkit badges
│   ├── data/
│   │   └── portfolioData.js    # Centralized portfolio content & links
│   ├── App.jsx                 # Root layout & grain overlay
│   ├── index.css               # Tailwind CSS v4 theme & custom utilities
│   └── main.jsx                # React entry point
├── .gitignore
├── index.html                  # Fonts, SEO & OpenGraph metadata
├── package.json
└── vite.config.js
```

---

## Local Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/prajwalAR7/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```
