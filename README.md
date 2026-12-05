# Park Gardemoen Fly

Frontend-only React and TypeScript website for Park Gardemoen Fly.

## Stack
- React, TypeScript, Vite, Tailwind CSS 4
- React Router
- Motion
- Radix UI primitives
- React Hook Form and Zod
- Lucide React
- Vitest and Testing Library

## Commands
- `npm install`
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`

Tailwind is integrated through `@tailwindcss/vite` and imported in `src/styles.css`. Use Tailwind utility classes for interface styling; keep that stylesheet focused on global base styles and shared custom rules.

## Configuration
Edit `src/config/business.ts`, `src/data/pricing.ts`, `src/data/services.ts`, `src/data/faqs.ts`, and `src/data/reviews.ts`. Unknown business details must remain disabled or null.

## Assets
The supplied logo is stored as a transparent PNG at `public/images/Park_GardenmoenFly_logo.png`; the original JPEG is retained in the same folder. Replace the stock parking hero image with approved facility photography when available.

## Frontend limitation
The booking flow is a demonstration. It does not send reservations, persist customer details, or claim a real booking was received.
