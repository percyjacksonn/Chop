# AI // ML — 3-Month Roadmap

React + Vite static site. Progress is stored in your browser (localStorage). No backend.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/

## Deploy on Vercel
Import the GitHub repo. Preset: Vite. Build: `npm run build`. Output: `dist`. Install: `npm install`.
`vercel.json` rewrites all routes to `index.html` so refreshing /roadmap etc. works.

## Edit content
All content lives in `src/data/` (weeks, resources, projects, advanced, sources).

## Shortcuts
Press space, then: f = search, h = help, 1–6 = pages.

## Honest notes
- Namish's AI/ML page is JavaScript-rendered; its curriculum and exact styling could not be retrieved. Layout follows only what was verifiable (hamburger nav, Q&A home, search bar with space+f / space+h hints).
- Links were not individually verified; X links may need login.
