# KZG Option House — Static Clone

A faithful, no-build, vanilla-JS clone of [`kzg-option-house.netlify.app`](https://kzg-option-house.netlify.app/) — a minute-aggregate US options daily report covering **505 trading days** (2024-05-17 → 2026-05-22).

> **For research / educational use only.** All data is a static snapshot of publicly observable market activity. See [Disclaimer](#disclaimer).

---

## Live demo

GitHub Pages: <https://zcardb.github.io/kzg-option-house/>

## What's in the box

- `index.html` — single-page shell (topbar, timeline, metric rail, session tape, workbench, 6 analysis panels)
- `styles.css` — full design tokens, light + dark theme, all panel layouts (~7600 lines)
- `app.js` — vanilla renderer (~2500 lines) covering:
  - Daily report canvas (PNG export via `html2canvas`)
  - Cross-day trend (30D / 90D / 1Y / ALL)
  - Market signal / regime / heatmap / bucket / rotation / momentum panels
  - Floating per-symbol tooltip (60-day sparklines + 8 metrics)
  - Full Chinese / English toggle, light / dark theme, persisted in `localStorage`
- `vendor/html2canvas.min.js` — only third-party dep (PNG export)
- `data/` — 26 MB of real packed data (505 day files, 98 symbol series, daily + symbol analytics)

## How it differs from the original

- ✅ Anti-scrape layer **disabled** (right-click, copy, DevTools all work)
- ✅ Production base64-gzip blob replaced with **plain `./data/*.json` fetches**
- ✅ Days are **lazy-loaded on demand** (only latest day + analytics + symbol-series bundle fetched up front) → first paint < 1.5 s instead of preloading all 25 MB
- ✅ Neighbouring days prefetched in the background after the first render for instant timeline scrubbing
- ✅ All 98 symbol series bundled into a single `data/symbol_series.json` to dodge 98 round-trips

Nothing else has been changed — every panel, tooltip, narrative and table is rendered by the original codepaths.

## Run locally

```bash
git clone https://github.com/zcardb/kzg-option-house.git
cd kzg-option-house
python3 -m http.server 8000
open http://127.0.0.1:8000/
```

No `npm install`, no bundler, no build step.

## Project structure

```
kzg-option-house/
├── index.html
├── styles.css
├── app.js
├── vendor/
│   └── html2canvas.min.js
└── data/
    ├── index.json                  # timeline + per-day previews (~152 KB)
    ├── analytics_daily.json        # 505 rows of KPIs (~228 KB)
    ├── analytics_symbols.json      # cumulative top-symbol ranks (~8 KB)
    ├── symbol_series.json          # 98-symbol cross-day series bundle (~4.3 MB)
    ├── _summary.json               # snapshot metadata
    ├── _all_symbols.json           # universe enumeration
    ├── days/2024-05-17.json … 2026-05-22.json   # 505 daily packed reports (~22 MB)
    └── series/AAPL.json … TSLA.json              # 98 per-symbol series (unbundled, optional)
```

## Tech stack

- Pure HTML + CSS + vanilla JS (no framework, no bundler)
- `html2canvas` for PNG export
- `localStorage` for theme / language persistence
- Static hosting on GitHub Pages

## Data origin

The packed dataset bundled here was extracted from the original site's `kzg-frame.js` blob (base64 + gzip JSON, decoded once and persisted to disk). The original creator pipelines from Polygon.io's `us_options_opra/minute_aggs_v1` flat files (see `PLAN.md` in the parent workspace for the full evidence chain).

This clone does **not** include any live data pipeline — to keep it daily-fresh you would need:
1. A Polygon.io Options Starter subscription (~$29/month)
2. An ETL job that emits `data/days/{YYYY-MM-DD}.json` in the same schema each US market close
3. A nightly `git push` (or any static-host re-upload)

## Disclaimer

This project is a UI study and a research artifact. The bundled snapshot reproduces the original site's static output and is intended for personal, non-commercial educational use only. If you are the original author and would like this taken down, please open an issue.

## License

Source code (HTML/CSS/JS in this repository) is MIT-licensed. The packaged data snapshot under `data/` remains the property of its original publisher and is included under fair-use research/education.
