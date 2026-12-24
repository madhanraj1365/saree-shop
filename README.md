# SMS Tex Sarees | E-commerce Platform

A full-stack web application for browsing and purchasing sarees, built with Next.js. The project demonstrates product catalog presentation, inventory-related workflows and integration with hosted services.

## Project overview

- Responsive storefront and product browsing.
- Catalog, collections, reviews and product display components.
- Server-side integration with Firebase and Cloudinary for application data and media.
- Next.js application structure with reusable UI components.

## Technology

| Area | Stack |
| --- | --- |
| Frontend | Next.js · React · JavaScript · Tailwind CSS |
| Server | Next.js server-side routes and libraries |
| Data and authentication | Firebase / Firebase Admin |
| Media | Cloudinary |
| Development | npm · ESLint · Git |

## Project layout

- `src/app/` — Next.js application pages and routes
- `src/components/` — reusable UI components
- `src/lib/` — server-side service and application logic
- `public/` — static assets
- `scratch_upload.js` — optional, manual media import utility

## Local development

1. Install a supported Node.js version for Next.js 16 (Node.js 20.9 or newer) and npm.
2. Clone this repository and run:

   ```bash
   npm ci
   npm run dev
   ```

3. Open http://localhost:3000.

A full local run requires your own development service accounts and environment configuration. Do not use production credentials or real customer data for a portfolio demo. Configure `.env.local` privately, including the relevant application-specific variables. Examples of server-side variables used in the code:

```dotenv
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

These are configuration names only, not a complete production environment template; other features may require additional settings. Never commit `.env.local`, service-account keys or payment-provider secrets.

## Validation

```bash
npm run lint
npm run build
```

A successful build and end-to-end checkout require the appropriate development configuration. Test payment and upload workflows only against authorized test services.

## Scope

This repository is a project source snapshot, not an unrestricted public deployment template. Operational configuration, customer data and third-party credentials are deliberately excluded.

## Author

Madhanraj Raji · [Portfolio](https://my-portfolio-madhanraj-raji.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/madhanraj13)
