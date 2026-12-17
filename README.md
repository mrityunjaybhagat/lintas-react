# Lintas Packaging — React website

A responsive redevelopment of the supplied Lintas Packaging static website, using React, Vite, React Router, Lucide icons and plain CSS. Bootstrap, jQuery and the legacy carousel plugins are not required.

## Start locally

Requires Node.js 20.19+ or 22.12+ (Node 22 LTS recommended).

```bash
npm install
npm run dev
```

Open the address shown in the terminal (normally http://localhost:5173).

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`. Deploy that directory to a static host. Configure the host to rewrite unknown paths to `index.html` (SPA fallback). A `public/_redirects` file is included for hosts supporting that convention. For Nginx, use `try_files $uri $uri/ /index.html;` in the location block.

## Project organisation

- `src/pages/`: separate React files for every page, including all five product categories.
- `src/components/`: reusable header, footer, section hero, product cards, gallery/lightbox, client list and CTA.
- `src/styles/global.css`: design tokens, component styles and responsive breakpoints.
- `src/App.jsx`: routing and legacy URL redirects.
- `public/images/`: optimised local WebP photographs, original LPPL logo and client images.
- `.env.example`: optional feedback API URL.

## Forms and backend

The downloaded legacy site did not include the `send-email/` server handler. By default the feedback form validates fields and opens an email draft addressed to the company; it does not claim to send a message. To integrate Laravel or another backend, copy `.env.example` to `.env` and set `VITE_FEEDBACK_ENDPOINT` to a real POST endpoint. The form submits JSON with the original keys: tbName, tbAddress, tbCity, tbState, tbCountry, tbZipCode, tbPhone, tbFax, tbEmail, tbQuery. The endpoint should validate, apply abuse protection and send/store the enquiry on the server. If the API is hosted on a different origin, configure CORS appropriately. Do not put secret API keys in Vite variables.

## Content and assets

- All seven HTML pages were adapted. Four product category HTML pages were absent, so the corresponding catalogue pages are built using the supplied images and navigation labels. Moulds uses the engineering-items image folder and notes that specifications need confirmation. Small cans appears both as a featured category and future project in the source; confirm its status before publication.
- The original homepage and About page disagree about founding year (1978 vs 1996) and annual capacity (1.5 million vs 1 million). These figures are omitted pending confirmation. The old site mentions both ISO 9001:2008 and ISO 9001:2015; the quality page preserves the documented 2019 certificate reference as historical, not confirmation of current certification.
- All shown catalogue, workshop, client and award images come from the supplied archive. The new hero image, `public/images/hero-metal.webp`, is an AI-generated illustrative industrial metal-container scene, not a photograph of the company or proof of product specifications. Its original prompt requested a premium editorial product photograph of unbranded silver tinplate cans, steel pails and ribbed drums on a charcoal-blue industrial floor. Generated using the built-in image generation tool.
- The original contact details and client/association names are retained from the source; verify they are current before publishing. Google Maps requires network access and the provided embed shows the Kasba area.
- The supplied archive had several very large JPGs; all displayed photos were resized and compressed to WebP for web performance. Original photos remain unchanged in the supplied archive.

## Validation

The Vite production build succeeded. All 12 content routes were loaded in Chromium at desktop (1440px) and mobile (390px) widths with no horizontal page overflow or JavaScript runtime errors. Desktop catalogue navigation, image enlargement and next-image control, keyboard Escape, mobile dropdown navigation, and feedback form reset were exercised. Live email delivery is not configured.
