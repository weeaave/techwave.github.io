# TechWave Demo

Landing page concept for TechWave. This is a demonstration project, not a real commercial product. The old static mockup's prices and invented customer claims were dropped; the page now presents the concept without fake results.

## Preview

<video src="assets/preview.mp4" controls muted playsinline preload="metadata" width="100%"></video>

If the player does not render in your viewer, open [`assets/preview.mp4`](assets/preview.mp4) directly.

## Local development

```sh
npm install
npm run dev
```

## Project structure

- `assets/preview.mp4` — screen recording used in this README
- `src/components` — page sections and shared UI pieces
- `src/components/reactbits` — vendored Aurora and BlurText components
- `src/hooks/useSmoothScroll.ts` — Lenis setup for inertial wheel scrolling and anchor links
- `src/lib/motion.ts` — shared easing and viewport settings for scroll animations
- `src/firebase.ts` — lazy-loaded Firebase Auth + Firestore for the demo form
- `src/styles.css` — the single stylesheet for the whole page

## Demo form and Firebase

The contact form writes demo requests to the `demoRequests` collection in the `techwave-demo-cc` Firebase project after anonymous sign-in. No real customer data should be sent through it.

Before the form can save anything, enable **Anonymous** under Firebase Authentication → Sign-in method, create a Cloud Firestore database, and publish `firestore.rules`:

```sh
npx firebase-tools login
npx firebase-tools use techwave-demo-cc
npx firebase-tools deploy --only firestore:rules
```

If Auth, Firestore, or the rules are not ready, the form shows a generic error instead of the technical details.

## Analytics

Page views are collected by `@vercel/analytics` through the `<Analytics />` component in `src/App.tsx`. Data shows up in the Vercel project dashboard once Web Analytics is enabled there.

## Deployment

Vercel is connected to this GitHub repository. Pushes to `main` run `npm run build` and publish `dist`; there is no separate deploy workflow.
