# TechWave Demo

React landing page concept for TechWave. This is a demonstration project, not a real commercial product. Prices, company claims, and service descriptions from the previous static mockup were removed; the page now presents a product concept without invented customer results.

## Local development

```sh
npm install
npm run dev
```

## Firebase demo connection

The app uses the supplied Firebase project `techwave-demo-cc` for Analytics and Firestore. The contact form writes demo requests to the `demoRequests` collection after anonymous Firebase sign-in. No real customer data should be submitted.

Enable **Anonymous** under Firebase Authentication → Sign-in method and create a Cloud Firestore database in the Firebase console. Then publish `firestore.rules` from the Firebase console or with Firebase CLI. The app reports a generic send error if these services or permissions are unavailable.

```sh
npx firebase-tools login
npx firebase-tools use techwave-demo-cc
npx firebase-tools deploy --only firestore:rules
```

The Firebase web configuration is public client configuration. Firestore rules, not the web API key, control database access.

## Analytics

The app also includes `@vercel/analytics` (Web Analytics for Vercel). The `<Analytics />` component is rendered in `src/App.tsx`; page views are collected automatically once the site is deployed on Vercel with Web Analytics enabled in the project dashboard.

## Deployment

The site is deployed on Vercel through its GitHub integration: pushes to `main` trigger a production build running `npm run build` and serving `dist`. GitHub Pages is no longer used.
