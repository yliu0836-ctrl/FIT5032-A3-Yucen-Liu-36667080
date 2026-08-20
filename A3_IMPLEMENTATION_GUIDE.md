# ElderConnect A3 implementation and submission guide

## Features implemented

| Business requirement | ElderConnect implementation |
| --- | --- |
| D.1 External authentication | Firebase Authentication with email/password registration, login, persistent session restoration and protected routes. |
| D.2 Email | A second-generation Firebase Cloud Function sends a SendGrid appointment confirmation on a Firestore booking creation. A separate admin-only callable function can resend it. |
| D.3 Interactive data tables | Admin dashboard has separate Appointment Management and User Management tables, each with search, sortable columns, pagination and CSV/PDF export. |
| D.4 Cloud deployment | Firebase Hosting configuration plus Cloudflare Pages configuration and SPA redirect are supplied. |
| E.1 Cloud Functions | `functions/index.js` contains Firestore-triggered and callable serverless functions, with SendGrid credentials stored as Firebase secrets. |
| E.2 Geo-location | Leaflet/OpenStreetMap service map has searchable clinics, marker popups, browser-geolocation and map focus controls. |
| E.3 Accessibility | Semantic landmarks, skip link, labels, live status messages, keyboard-visible focus, responsive layout and reduced-motion support. |
| E.4 Export | Both administrative tables can export their filtered data to CSV or PDF. |
| F.1 Innovation | Role-aware care dashboard, appointment summary, medication reminder and weekly wellbeing goal. |

## Run locally

```powershell
npm install
npm run dev
```

Without a `.env.local` file the app remains usable in demo mode. Use `admin@elderconnect.org` / `admin123` to show the admin features, or `margaret@example.com` / `elder123` for the senior dashboard.

## Enable the real cloud services

1. Create a Firebase project, add a Web App, activate **Email/Password** in Firebase Authentication and create a Firestore database.
2. Copy `.env.example` to `.env.local`, then replace each value with the Firebase Web configuration. Do not commit `.env.local`.
3. In the Firebase console, create the first account, then set its Firestore `users/{uid}` document `role` to `admin`. User-created accounts only receive `senior` or `caregiver` roles.
4. Install the Firebase CLI, then set the actual project ID in `.firebaserc`.
5. Deploy rules and backend:

```powershell
cd functions
npm install
cd ..
firebase functions:secrets:set SENDGRID_API_KEY
firebase functions:secrets:set SENDER_EMAIL
firebase deploy --only firestore:rules,functions
```

6. Build and deploy the website:

```powershell
npm run build
firebase deploy --only hosting
```

Alternatively deploy `dist/` to Cloudflare Pages using the supplied `wrangler.toml`; configure the same `VITE_FIREBASE_*` values in the Pages build environment.

## Demonstration checklist

Record one continuous video showing: Firebase registration/login; a protected dashboard; a valid booking and the resulting Firestore record/email; both admin tables searching, sorting and paginating; CSV/PDF download; the service map and “Use my location”; keyboard navigation/visible focus; the deployed public URL; the innovative care dashboard.

## What cannot be completed without your account

Only you can create the Firebase, SendGrid and Cloudflare accounts, choose their billing/project settings, set private secrets, invite your tutor to GitHub, publish the deployment, and record/upload the personal narration video. The project contains all required source/configuration files, but those account-bound actions require your identity and approval in the provider dashboards.
