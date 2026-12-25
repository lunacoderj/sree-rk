# sree-rk

Website for **Sree RK Mobile Service & Accessories** — Tagarapuvalasa, Visakhapatnam.

## Pages
- `/` — Home (Desktop hero matching client banner, trust indicators, about preview, 8 repair services, equipment, accessories, multi-brand grid, separate desktop & mobile 5-image carousels, 5-step process, customer feedback invitation, Google Maps, FAQ, final CTA)
- `/about` — About Sree RK, technician & equipment showcase, supported brands, commitment
- `/services` — 8 repair categories, detailed alternating service sections, accessories showcase, equipment, repair process, WhatsApp enquiry form, FAQ
- `/contact` — Direct phone/WhatsApp/address cards, Google Maps embed, validated 7-field WhatsApp enquiry form, FAQ
- `/privacy-policy` — Privacy Policy (WhatsApp-only client-side enquiry flow disclosures)
- `/terms-and-conditions` — Terms & Conditions

## Tech Stack
- Vite 8 + React 19 + TypeScript + Vanilla CSS
- `react-router-dom`, `lucide-react`, `framer-motion`, `embla-carousel-react`

## Local Development
```bash
npm install
npm run dev
npm run build
npm run lint
```

## Notes Before Production Launch
- Update `siteUrl` in `src/data/business.ts`, `public/sitemap.xml`, and `public/robots.txt` to the final production domain.
- Replace `mapsEmbedUrl`, `mapsDirectionsUrl`, and `googleReviewUrl` with the verified Google Business Profile links once confirmed.
- Add verified `instagramUrl` / `facebookUrl` (hidden automatically when empty) and genuine Google reviews as available.
