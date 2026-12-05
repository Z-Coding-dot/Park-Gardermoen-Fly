# Architecture

## Frontend-only boundary
The application uses React state and central TypeScript configuration. It creates no reservations, accounts, payments or server calls.

## Key areas
- `src/config/business.ts`: brand and contact configuration
- `src/data/pricing.ts`: parking prices and formatting
- `src/data/services.ts`: service enablement
- `src/data/faqs.ts`: FAQ content
- `src/data/reviews.ts`: verified review data only
- `src/types/booking.ts`: strongly typed booking state

## Future integration
Booking submission should be isolated behind a service adapter that sends validated data only after a real backend contract is defined.