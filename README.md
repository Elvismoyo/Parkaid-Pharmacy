# Parkaid Pharmacy

A React and TypeScript site that helps Brooklyn customers check pharmacy hours, prepare a return and request local delivery.

[Live site](https://parkaidpharmacy.com/) · [Portfolio](https://elvismoyo.com/)

## Why I built it

I’ve worked at Parkaid since 2023, when I pitched our first website. At the counter, I’ve had to explain why a QR code won’t work for a package return. We need a printed barcode label. When I rebuilt the frontend in 2026, I put that rule on the service card and the drop-off form to save customers a second trip.

## How it works

React Router handles `/`, `/about` and `/contact`. The browser reads hours and services from [pharmacyData.ts](src/data/pharmacyData.ts). The backend runs separately.

```mermaid
flowchart TD
    A[Firebase Hosting] --> B[React app]
    B --> C[Local hours and services]
    B --> D[Reviews]
    D -->|GET| E[Reviews API]
    D -->|Feed unavailable| F[Google listing]
    B --> G[Contact form]
    G -->|Preview| H[Local validation]
    G -->|Request token| I[reCAPTCHA v3]
    G -->|POST with token| J[Contact API]
```

## Key features & technical choices

- I use `Intl.DateTimeFormat` with `America/New_York` so visitors see Brooklyn hours from any time zone. The next opening skips Saturday.
- The delivery link preselects the order topic. The prescription service links to a phone call.
- The carousel shows selected four- and five-star comments, newest first. It pauses during interaction and starts paused for visitors who prefer reduced motion.
- The phone number, directions, hours and drop-off rule stay visible without JavaScript.

## Tech stack

- **Frontend** · React 18, TypeScript, React Router 6, CSS, SVG and Lucide
- **Integrations** · Fetch API and Google reCAPTCHA v3
- **Build and checks** · Vite 7, Node.js test runner and GitHub Actions
- **Hosting** · Firebase Hosting with a rewrite to `index.html` for browser routes

## API endpoints & data model snapshot

The two Node.js endpoints run separately on Cloud Run. This repository contains the frontend.

| Method | Path | Requirements | Purpose |
| --- | --- | --- | --- |
| GET | `/getInfo` | Configured reviews URL | Read a JSON array of Google reviews. |
| POST | `/contact` | Parkaid domain, contact URL and reCAPTCHA token for `contact_form` | Send a question or over-the-counter delivery request. |

- **Review** · The UI reads `reviewId`, `starRating`, `createTime`, `comment` and optional `reviewer.displayName` and `reviewer.profilePhotoUrl`. It skips blank comments.
- **Contact** · The JSON body contains `from_name`, `email`, `phone_number`, `subject`, `message` and `recaptchaToken`. Confirmation requires an HTTP 2xx response with a truthy `success` field.

## Running it locally

I tested this with Node.js 22.23.5 and npm.

```sh
git clone "https://github.com/Elvismoyo/ParkaidPharmacy.git" ParkaidPharmacy
cd ParkaidPharmacy
npm ci
cp .env.example .env.local
npm run dev
```

Open the URL Vite prints. Leave the settings blank for the demo.

| Public build setting | Use |
| --- | --- |
| `VITE_REVIEWS_URL` | Full HTTPS reviews endpoint. Without it, the Google listing remains available. |
| `VITE_CONTACT_URL` | Full HTTPS contact endpoint. |
| `VITE_RECAPTCHA_SITE_KEY` | Public site key for the pharmacy domain. |

Vite includes these settings in the browser bundle. Keep verification secrets and mail credentials on the server.

```sh
npm test
npm run build
npm run preview
```

Tests cover [store hours and service links](tests/hours.test.mjs), [review rotation](tests/reviews.test.mjs) and [contact configuration](tests/contact.test.mjs). On pull requests and pushes to `main`, [CI](.github/workflows/ci.yml) runs a clean install, tests, TypeScript checks and the Vite build.

After `git add`, run `npm run check:commit` in Bash. This scans staged files with Gitleaks. Install Gitleaks first outside Linux x64.

## Known tradeoffs & what’s next

Holiday closures need manual updates. I’d add date overrides and generate the structured data and HTML fallback from the same schedule.

## Demo / access notes

No sign-in is required. Locally, choose **Request delivery**, enter sample details and select **Check form**. This validates the fields without requesting a token or sending a message.

Submissions require both contact settings on `parkaidpharmacy.com` or `www.parkaidpharmacy.com`. Keep test messages local and leave out medical details.

The day and evening storefront illustrations were generated with AI from photos of Park Avenue.
