# KZG Option House — React + Vite Edition

A React + Vite port of [`kzg-option-house.netlify.app`](https://kzg-option-house.netlify.app/) — a minute-aggregate US options daily report covering **505 trading days** (2024-05-17 → 2026-05-22).

> **Vanilla version** lives on the [`main`](https://github.com/zcardb/kzg-option-house/tree/main) branch and is live at <https://zcardb.github.io/kzg-option-house/>.
> **This branch (`react`)** is the same dashboard wrapped in a Vite + React shell — identical behavior, modern dev experience.

## Tech stack

- **React 18** + JSX
- **Vite 5** (dev server, HMR, production build, esbuild + Rollup)
- **html2canvas 1.4.1** (npm dep, for PNG export) — replaces the vendored `vendor/` script
- Pure CSS (single `src/styles.css`, ~7600 lines, with CSS variables for light/dark themes)
- Static JSON data under `public/data/` (26 MB, 614 files)

## Architecture

This branch uses a **pragmatic "Vite shell + legacy core" pattern**:

- `src/App.jsx` — a 1:1 JSX translation of the original `index.html` body. All the original `id` and `class` attributes are preserved.
- `src/legacy/app.js` — the original 2500-line dashboard module, unchanged except for:
  1. `import html2canvas from "html2canvas"` (was a `<script>` tag)
  2. The bottom-of-file `loadIndex().catch(...)` is now wrapped in an exported `init()` function
- React mounts the DOM shell, then calls `init()` once in a `useEffect`. From that point the original code drives everything (event listeners, fetches, re-renders, tooltip, PNG export).

This guarantees **100% behavioral parity** with the vanilla branch while giving us the React + Vite tech stack benefits:

- ✅ `npm run dev` HMR (CSS edits are instant)
- ✅ `npm run build` produces minified, hashed, gzip-friendly bundles
- ✅ React DevTools integration
- ✅ Standard `package.json` workflow
- ✅ A clean migration path to gradually componentize panels if desired

## Run locally

```bash
git clone -b react https://github.com/zcardb/kzg-option-house.git
cd kzg-option-house
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # → dist/
npm run preview      # serve the production build
```

## Project structure

```
kzg-option-house/
├── package.json
├── vite.config.js          # base: "./" → relative paths for any host
├── index.html              # Vite entry: <div id="root"> + main.jsx
├── src/
│   ├── main.jsx            # ReactDOM.createRoot().render(<App />)
│   ├── App.jsx             # JSX 1:1 mirror of the original body
│   ├── styles.css          # original styles, unchanged
│   └── legacy/
│       └── app.js          # 2500-line renderer, just exports init()
└── public/
    └── data/               # 26 MB, copied verbatim to dist/data/ at build
        ├── index.json
        ├── analytics_daily.json
        ├── analytics_symbols.json
        ├── symbol_series.json
        ├── days/2024-05-17.json … 2026-05-22.json
        └── series/AAPL.json … TSLA.json
```

## Build output

A vanilla `npm run build` produces:

```
dist/index.html              0.41 KB │ gzip:   0.31 KB
dist/assets/index-*.css    104.56 KB │ gzip:  17.40 KB
dist/assets/index-*.js     430.49 KB │ gzip: 119.79 KB  (React + html2canvas + app.js)
dist/data/                    26 MB                       (untouched JSON snapshot)
```

The whole `dist/` directory is self-contained and can be deployed to any static host.

## What did NOT change

- Every panel renderer, narrative template, tooltip layout, PNG export, sparkline, heatmap, rotation quadrant, momentum row — identical to the vanilla branch.
- The complete data schema and lazy-loading logic (only the latest day is preloaded; others are fetched on demand with ±3-day prefetch).
- Anti-scrape layer is still disabled.

## License & disclaimer

Same as the vanilla branch — see the [`main` branch README](https://github.com/zcardb/kzg-option-house/blob/main/README.md). MIT license on code; data snapshot for research/education only.
