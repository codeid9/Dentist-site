# Lumina Dental Studio

A responsive boutique dental clinic landing page built with Next.js App Router, React, Tailwind CSS v4 and Framer Motion.

## Requirements
- Node.js 20.9+
- npm

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Content and imagery
Edit `data/content.js` to change all site copy, contact details, doctors, services and image URLs. Images are served from Unsplash and configured in `next.config.mjs`.

## Important before launch
- Replace the demo clinic address, phone, email, doctors, testimonials and social URLs with verified business information.
- Replace the demo Unsplash photography with licensed clinic photography.
- The contact form currently validates in the browser and shows a demo success state. Connect it to a secure booking API, CRM or email provider before accepting real enquiries.
- Replace the Google Maps embed query with the clinic's actual map embed URL.
- Update `metadataBase`, canonical domain and JSON-LD business details in `app/layout.js` and `app/page.js`.
- Add a privacy policy and consent flow appropriate to the clinic's jurisdiction.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository. Vercel detects Next.js automatically.
4. Keep the default build command (`next build`) and output settings.
5. Click **Deploy**.
6. Add your custom domain in Project → Settings → Domains, then update the metadata and structured data URLs to match.
