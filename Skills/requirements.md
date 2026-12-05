# Park Gardermoen Fly — Product and Frontend Requirements

## Purpose

Build a polished, responsive Norwegian website for Park Gardermoen Fly that helps travelers understand the parking offer, review verified information, and begin a clear booking journey. The visual identity should feel trustworthy, calm, modern, and Scandinavian, using the supplied logo and its navy and green palette.

This document is the product brief and acceptance guide. It describes the intended end state; it must not imply that unfinished features already exist. Keep unknown business facts configurable and unpublished until confirmed.

## Current project baseline

The repository currently contains a React, TypeScript, and Vite application with a homepage, shared header/footer, pricing data, and a six-screen booking preview. Most other routes render a generic placeholder. The booking screens retain state while navigating, but do not yet enforce required-field validation or complete a real reservation. Business, service, pricing, FAQ, and review data files exist, but some are placeholders and must be checked before being presented as factual.

The current styling is primarily hand-written CSS. Tailwind CSS is a required part of the project stack and must be installed and configured in Vite; new and progressively migrated interface styling should use Tailwind utility classes. Keep only small global/base rules and genuinely shared custom styles in CSS. Do not claim Tailwind is active until its dependency, Vite integration, and CSS entry point are in place.

## Product and trust requirements

- Use Norwegian Bokmål for customer-facing content and correct Norwegian spelling and characters.
- Treat [Flightpark](https://www.flightpark.no/) as a reference for information architecture and the booking journey only. Do not copy its text, visual design, logo, images, prices, policies, or testimonials.
- Use the supplied Park Gardermoen Fly logo without changing its artwork or proportions.
- Never invent services, operating procedures, prices, location details, contact information, reviews, guarantees, certifications, or business statistics. Keep unverified content hidden or clearly marked as unavailable in configuration.
- Keep the experience frontend-only. Do not add a server, database, payment processing, authentication, or real reservation submission.
- Identify the booking experience as a preview wherever needed. Never suggest that a booking or contact message was sent or saved.

## Technology and implementation

- React, TypeScript with strict mode, Vite, React Router, and Tailwind CSS.
- Use Motion for React only where restrained motion improves feedback; respect reduced-motion preferences.
- Use Lucide React for interface icons. Add other libraries only to solve a concrete need.
- Use typed data and component props; avoid `any` and do not add JavaScript/JSX application files.
- Keep business details, navigation, prices, FAQs, reviews, and service availability in central typed configuration/data modules.
- Build reusable page sections and form controls where they improve consistency. Keep the structure understandable and proportional to the app; do not create empty routes or abstraction for its own sake.
- Preserve keyboard access, visible focus, semantic landmarks, associated labels, sufficient contrast, and useful screen-reader names.

## Brand and visual direction

- Use the supplied logo as the source of truth for brand colors. Initial reference colors are navy `#062A57`, green `#0AA84F`, white, soft gray-green, and dark text; refine them only after checking the asset.
- Use an editorial, spacious layout with clear type hierarchy, practical booking controls, and relevant, licensed photography.
- Avoid generic SaaS patterns, decorative gradients, excessive shadows or rounded cards, fabricated social proof, and distracting animation.
- Make stock images easy to replace with approved business photography. Add meaningful alternative text or mark purely decorative images accordingly.

## Scope and priorities

Deliver in this order. Mark a requirement complete only after the working route or interaction exists.

### 1. Core experience

- Homepage with a clear value proposition, prominent booking entry point, verified benefits, configured price information (or a clear “contact us for price” state), a concise process explanation, FAQ preview, and contact/booking CTA.
- Responsive shared header, accessible mobile navigation, and useful footer.
- Booking preview at `/bestill` with six steps: parking period, customer and vehicle, car care, additional services, review, and preview confirmation.
- Preserve entered form state between steps. Validate dates (including return date not preceding departure), required fields, email/phone formats, and terms before advancing where applicable.
- Only show selectable services and prices that are enabled in verified configuration. Clearly handle unknown prices.
- On the final screen, show a local preview reference and the notice: “Dette er en forhåndsvisning av bestillingsprosessen. Ingen reservasjon er sendt.” Do not persist sensitive customer information.

### 2. Useful supporting pages

Implement substantive pages only when their content is available: pricing, services, how it works, FAQ, terms/privacy, and contact. Service-specific pages such as EV charging, detailing, rental, or business agreements are conditional on confirmation. Until implemented, remove links to placeholder routes or label them clearly as unavailable; a generic title-only page does not count as a finished page.

The contact form, if present, validates in the browser and presents a message preview or configured `mailto:` link. It must not claim server delivery.

### 3. Documentation

- Keep the README accurate and include installation, development, build, type-check, lint, and test commands plus instructions for editing business data and replacing assets.
- Maintain `docs/reference-analysis.md`, `docs/design-system.md`, and `docs/architecture.md` only with findings and decisions that were actually made. Do not claim external research or design tools were used unless they were.

## Responsive behavior

Design mobile-first and verify the main experience at approximately 375, 390, 768, 1024, 1440, and 1920 pixels. Prevent horizontal overflow, maintain comfortable touch targets, keep booking fields usable on small screens, and adapt navigation, pricing information, and multi-step progress for narrow layouts.

## Acceptance criteria

- Tailwind is installed, configured through Vite, imported from the application CSS entry point, and used by the application; do not leave an unused Tailwind setup beside a purely custom-CSS interface.
- All visible navigation leads to a meaningful implemented destination; no unsupported service is advertised.
- All routes render without broken assets or runtime errors, and the booking preview behaves consistently across all six steps.
- Pricing and business claims come from configuration and remain absent when unverified.
- The interface works with keyboard navigation, reduced motion, and narrow viewports.
- Before delivery, run the available type check, lint, tests, and production build, and report any command that could not be run.

## Out of scope

Backend/API, database, authentication, real booking persistence or transmission, payment gateway, admin dashboard, unverified commercial claims, and copying proprietary Flightpark assets or content.
