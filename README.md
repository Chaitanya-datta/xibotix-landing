# XIBOTIX — Landing Page

A responsive landing page for XIBOTIX, an AI-robotics company working across two domains:
**Humanoid Robotics** and **Rehabilitation Devices**. Built for the XIBOTIX Web Development
Intern screening assignment.

## Tech Stack

- React 19 + Vite
- Tailwind CSS 3
- Framer Motion (scroll and hover animations)
- lucide-react (icons)

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Opens the app at `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

## Folder Structure

```
xibotix-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/           # reserved for official brand assets
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Domains.jsx
│   │   ├── Products.jsx
│   │   ├── Technology.jsx
│   │   ├── WhyChoose.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Features

- Equal-weight presentation of both XIBOTIX domains (Humanoid Robotics and
  Rehabilitation Devices) using a shared visual language — a dual-tone accent system
  (circuit blue for robotics, vitality teal for rehabilitation) that ties the two
  halves of the business into one cohesive brand.
- Fully responsive across desktop (1440px), tablet (768px), and mobile (390px), with a
  collapsing hamburger navigation menu on small screens.
- Scroll-triggered reveal animations and hover micro-interactions built with Framer Motion,
  including a floating hero image and lifting product/domain cards.
- Component-based architecture with no repeated markup or inline styles.
- SEO-ready: descriptive meta title/description, Open Graph and Twitter tags, semantic
  heading hierarchy (single `h1` in the hero, `h2` per section, `h3` per card), descriptive
  `alt` text on every image, and `loading="lazy"` on all non-critical images.
- Accessible: semantic landmarks (`header`, `main`, `nav`, `footer`), visible keyboard focus
  states, and `prefers-reduced-motion` support.

## AI Usage Disclosure

This project was built with AI assistance (Claude, Anthropic). AI was used to:
- Scaffold the component structure and Tailwind design tokens.
- Generate the initial JSX/CSS for each section listed above.
- Draft this README.

All placeholder imagery is royalty-free stock photography from Unsplash and is marked in
each `alt` attribute for replacement with official XIBOTIX product photos before launch.
Copy, layout decisions, and final review were done by the author.

## Deployment

The project builds to a static `dist/` folder and can be deployed to any static host:

**Vercel**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
netlify deploy --prod --dir=dist
```

**GitHub Pages / any static host**
```bash
npm run build
# upload the contents of dist/ to your host
```
