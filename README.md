# itz_Secret Project — Portfolio

Portfolio for itz_Secret Project: websites for small businesses. Monochrome theme with a WebGL background.

**Live:** [itzsecretportfolio.vercel.app](https://itzsecretportfolio.vercel.app/#contact)

**Stack:** Vite and plain JavaScript, no runtime dependencies (about 8 KB of gzipped JS).

---

If you like this portfolio, consider leaving a **star** — it helps a lot and keeps me motivated to build more open projects.

[![GitHub stars](https://img.shields.io/github/stars/itzSecretProject/portfolio?style=social)](https://github.com/itzSecretProject/portfolio/stargazers)

---

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Features

- **WebGL background** — monochrome light pools in a plain WebGL shader, drawn at half resolution, paused when the tab is hidden and frozen for reduced motion.
- **Motion** — a short intro once per tab that never waits for the page to load, CSS hero reveal and scroll reveals driven by `IntersectionObserver`. Content stays visible if JavaScript doesn't run.
- **Animated nav** — a white pill slides between sections as you scroll.
- **i18n** — auto-detects the device language (Español / English / Français / العربية). Arabic switches to RTL.
- **Dynamic age** — birthday 17 July; the age updates itself every year (no manual edits).
- **Fully responsive** — phone, tablet, laptop, iOS/Android. Mobile menu, touch-safe interactions, `svh` units.
- **SEO** — meta tags, Open Graph, Twitter cards, JSON-LD (`ProfessionalService`), `robots.txt`, `sitemap.xml`.

## Security

- 100% **static site** — no backend, no database, **no SQL** → SQL injection is impossible.
- All dynamic text is set via `textContent` (never `innerHTML`) and there is no user input → no XSS surface.
- **Content-Security-Policy** restricts scripts to our own origin (blocks injected/3rd-party scripts).
- Server headers for deploy in `public/_headers` (Netlify/Cloudflare) and `vercel.json` (Vercel):
  HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- `npm audit --omit=dev` → **0 vulnerabilities** in shipped code (the only audit notes are build-time dev tools, never sent to the browser).

## Structure

```
portfolio/
├── index.html        # markup, content, SEO & security meta
├── vercel.json       # security headers (Vercel)
├── public/
│   ├── logo.png      # logo (transparent), Open Graph image
│   ├── logo-64.png   # favicon and nav logo
│   ├── intro.js      # runs before first paint: enables reveals, plays the intro once per tab
│   ├── work/         # project screenshots
│   ├── _headers      # security headers (Netlify/Cloudflare)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── style.css     # monochrome design system
    ├── background.js # WebGL shader background
    ├── i18n.js       # languages (es/en/fr/ar) + detection
    └── main.js       # reveals, nav, mobile menu, background start
```

## Customise

- Text → `src/i18n.js` (per language).
- Colors → `:root` in `src/style.css`.
- Set your real domain in `index.html` (`canonical`, OG/Twitter URLs), `robots.txt`, `sitemap.xml`.

Respects `prefers-reduced-motion`.

## License

Copyright (c) 2025 itzSecretProject. All rights reserved. See [LICENSE](./LICENSE).
