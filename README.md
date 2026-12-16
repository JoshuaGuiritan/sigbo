# Sugbo

A pocket guide to Cebu City. Static frontend. No environment variables.

## Local

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel

Import this private GitHub repository in Vercel, or from a logged-in CLI run:

```bash
npx vercel
```

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none

The site is a static frontend. Exchange rates (Frankfurter), translation (MyMemory), and weather (Open-Meteo) are called from the visitor’s browser.
