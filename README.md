# portfolio

My portfolio site: [itzsecretportfolio.vercel.app](https://itzsecretportfolio.vercel.app)

Vite and plain JavaScript, no framework. The background is a small WebGL shader drawn at half resolution. Text is in English, Spanish, French and Arabic, picked from the browser language.

```bash
npm install
npm run dev
npm run build
```

## Layout

```
index.html        markup, meta tags, CSP
vercel.json       security headers
public/intro.js   runs before first paint, plays the intro once per tab
src/background.js WebGL background
src/i18n.js       translations and language detection
src/main.js       scroll reveals, nav, mobile menu
src/style.css     styles
```

## Notes

- The shader pauses when the tab is hidden and draws a single still frame if reduced motion is on.
- All translated text goes in through `textContent`. The CSP only allows scripts from the site itself.
- Arabic switches the page to right-to-left.

## License

All rights reserved. See [LICENSE](./LICENSE).
