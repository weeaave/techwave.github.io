# TechWave Demo

React landing page concept for TechWave. This is a demonstration project, not a real commercial product. Prices, company claims, and service descriptions from the previous static mockup were removed; the page now presents a product concept without invented customer results.

## Local development

```sh
npm install
npm run dev
```

## Demo form

The contact form is a front-end demo only. Submitting it briefly shows a sending state, then confirms that the data was not sent or stored anywhere. No backend or database is connected.

## Analytics

The app includes `@vercel/analytics` (Web Analytics for Vercel). The `<Analytics />` component is rendered in `src/App.tsx`; page views are collected automatically once the site is deployed on Vercel with Web Analytics enabled in the project dashboard.

## Deployment

The site is deployed on Vercel through its GitHub integration: pushes to `main` trigger a production build running `npm run build` and serving `dist`. GitHub Pages is no longer used.
