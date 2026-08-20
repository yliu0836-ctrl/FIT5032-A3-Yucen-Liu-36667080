# ElderConnect A3 implementation and submission guide

## Features implemented

| Business requirement | ElderConnect implementation |
| --- | --- |
| D.1 External authentication | Firebase Authentication with email/password registration, login, persistent session restoration and protected routes. |
| D.2 Email | A Cloudflare Pages Function validates the Firebase session and sends a Resend appointment confirmation. The email API key is an encrypted Cloudflare secret. |
| D.3 Interactive data tables | Admin dashboard has Appointment Management and User Management tables, each with search, sortable columns, pagination and CSV/PDF export. |
| D.4 Cloud deployment | Cloudflare Pages configuration, SPA redirect and GitHub deployment workflow are supplied. |
| E.1 Cloud Functions | `functions/api/send-confirmation.js` is a serverless Cloudflare Pages Function. It verifies a Firebase ID token and calls the email API server-side. |
| E.2 Geo-location | Leaflet/OpenStreetMap service map has searchable clinics, marker popups, browser-geolocation and map focus controls. |
| E.3 Accessibility | Semantic landmarks, skip link, labels, live status messages, keyboard-visible focus, responsive layout and reduced-motion support. |
| E.4 Export | Both administrative tables can export their filtered data to CSV or PDF. |
| F.1 Innovation | Role-aware care dashboard, appointment summary, medication reminder and weekly wellbeing goal. |

## Run locally

```powershell
npm install
npm run dev
```

Without `.env.local` the app remains usable in demo mode. The deployed Cloudflare email function is intentionally not run by Vite.

## Enable the real cloud services

1. Create a Firebase project, add a Web App, activate **Email/Password** and create a Firestore database.
2. Copy `.env.example` to `.env.local`, then replace the values with Firebase Web configuration. Do not commit `.env.local`.
3. Create the first account, then set its Firestore `users/{uid}` document `role` to `admin`. User-created accounts only receive `senior` or `caregiver` roles.
4. Deploy `firestore.rules` using Firebase CLI, or publish the same rules manually in the Firebase Console.
5. Create a Resend account and API key. On the free plan, use your account email as the test recipient unless you have verified a sending domain.
6. In Cloudflare, create a Pages project by connecting this GitHub repository. Set build command to `npm run build` and output directory to `dist`.
7. Before deployment, add these **Production** values under **Settings → Variables and Secrets**:

```text
VITE_FIREBASE_API_KEY=your-firebase-browser-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
FIREBASE_API_KEY=your-firebase-browser-key
RESEND_API_KEY=your-resend-api-key
RESEND_FROM=ElderConnect <onboarding@resend.dev>
```

Cloudflare must deploy from GitHub instead of Dashboard Direct Upload so the root `functions/` directory is included. The site then serves the serverless email endpoint at `/api/send-confirmation`.

## Demonstration checklist

Record one continuous video showing Firebase registration/login; protected role dashboard; booking, Firestore document and received email; both admin tables searching, sorting and paginating; CSV/PDF download; service map and location button; keyboard navigation and visible focus; deployed URL; innovative care dashboard.

## Account-bound steps

Only you can create Firebase, Resend and Cloudflare accounts, set secrets, invite your tutor to GitHub, publish the deployment, and record/upload personal narration. The source and configuration are prepared, but these actions require your own account approval.
