# Mahaveer Polyclinic Patient Website — December 2026 Editorial Redesign

## Source
Based on the user-supplied `website(1).zip`. The previous compiled `dist` was stale and is intentionally **not** included. This is a complete **Vite source package** for deployment; `/public` has been restored with the original supplied logo, fonts and illustrations so a fresh build retains the assets.

## Functional changes

1. **Home exploded illustrations**: enlarged the chapter canvas and art from the prior compact 265px limit to about 490–620px on desktop, with responsive mobile proportions. No artificial 1150px blank chapter height.
2. **Doctors**: rebuilt into a full-bleed photography directory with specialty chips, live text search and preserved appointment actions. Original photo aspect is cropped intentionally with `object-fit: cover` so there is no artificial padding/letterboxing from the card CSS.
3. **Pharmacy**: separate warm editorial hero, in-stock / prescription filters and full-bleed medicine photographs. Cart, wishlist, prescription and checkout behaviour remain routed through the existing patient APIs.
4. **About**: fully new editorial page with hero artwork, clinic story, four-service ecosystem, visit journey and contact / booking actions. Content describes workflow without inventing credentials, hours, doctors or medical guarantees.
5. **Search**: dedicated care-finder page with integrated large query input, quick searches, category tabs and live counts across clinicians, tests and medicines. Prevents the previous giant unstructured cards.
6. **Laboratory tests**: dedicated full-width diagnostic hero, preparation and collection information, real catalog category filters, test grid, 4-stage lab journey and clinical-review notice.
7. **Physiotherapy**: separate mobility-themed hero, three-step explanation and current clinician search.
8. **Responsive and accessibilty**: tablet/mobile grid layouts, keyboard focus treatments, dark-mode overrides, loading/error states and preserved empty state components.

## Preserved
Patient login and OTP limitations, booking, lab booking, pharmacy checkout, UPI and payments, account pages, prescriptions, reports, notifications, Cloudinary-supplied catalog image URLs and backend API contract. No database or production deployment was modified.

## Local validation
- All source JS/JSX files parsed with the installed TypeScript JavaScript/JSX parser (zero syntax errors).
- All five CSS files parsed without top-level errors using `tinycss2`.
- All referenced local artwork files exist under `public/images/`.
- Required component exports/imports and app routes checked by source-level assertions.
- An actual `npm run build`, Chromium rendering and hosted E2E testing **could not be completed**, because `npm ci` timed out online and failed offline due missing cache packages. Run them in a network-enabled dev/CI environment before deploying publicly.

## Deploy
Set the Vercel Root Directory to `website`, install with `npm ci`, build with `npm run build`, Output Directory `dist`. Existing `vercel.json` API rewrites and security headers are retained. Do not upload stale prior `dist` files to production.

## Important data note
The supplied screenshots show test/demo doctor profiles and medicine packaging placeholders. UI changes do not create licensed doctor records or real pharmacy inventory. Verify or deactivate those preview records in the Admin catalog and ensure the public backend filters demo records before live launch. This is a content/database task, not a visual styling issue.
