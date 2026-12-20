# TechWave Demo

React landing page concept for TechWave. This is a demonstration project, not a real commercial product. Prices, company claims, and service descriptions from the previous static mockup were removed; the page now presents a product concept without invented customer results.

## Local development

```sh
npm install
npm run dev
```

## Firebase demo connection

The app uses the supplied Firebase project `techwave-demo-cc` for Analytics and Firestore. The contact form writes demo requests to the `demoRequests` collection after anonymous Firebase sign-in. No real customer data should be submitted.

Enable **Anonymous** under Firebase Authentication → Sign-in method and create a Cloud Firestore database in the Firebase console. Then publish `firestore.rules` from the Firebase console or with Firebase CLI. The app gracefully reports a save error if these services or permissions are unavailable.

```sh
npx firebase-tools login
npx firebase-tools use techwave-demo-cc
npx firebase-tools deploy --only firestore:rules
```

The Firebase web configuration is public client configuration. Firestore rules, not the web API key, control database access.

## Deployment

Vercel can build the project with `npm run build`; the output directory is `dist`.
The repository also contains a GitHub Pages workflow that builds and publishes `dist` when `main` changes. Select **GitHub Actions** as the Pages build and deployment source in the repository settings if it is not already selected.
