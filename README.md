# Delta Schools Explorer

A mobile-first web app to help Luca and Lipe pick their secondary schools in Delta School District (BC, Canada) for their year abroad.

- **Map**: all 7 schools plus rec centres, soccer fields, courts, shops, transit and nature spots (OpenStreetMap, no API key).
- **Schools**: the list, with a fit for each brother (soccer, business and economics for Luca; basketball and a close-knit school for Lipe).
- **School page**: key facts, sports, business courses, academies, pros and cons, a Google map, Street View, directions and sources.
- **Compare**: 2–3 schools side by side.
- **Area**: North Delta, Ladner and Tsawwassen, and how to get to Vancouver.

## Run locally

```sh
npm install
npm run dev            # http://localhost:5173/canada_shools_app/
npm run dev -- --host  # to open it from a phone on the same Wi-Fi
```

## Data

All content lives in `src/data/schools.json` and `src/data/places.json`, researched in December 2026 from the district pages, the 2026–27 course guides for international students, BC Ministry enrolment data and OpenStreetMap. Every school lists its sources. Values that couldn't be confirmed are `null` and show as "Not published".

## Deploy

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). In the repo settings, set Pages → Source to "GitHub Actions" once.
