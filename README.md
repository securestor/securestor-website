## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`
3. Production build: `npm run build` (type-checks, then outputs to `dist/`)

## Configuration

| Variable | Purpose |
|---|---|
| `VITE_CONTACT_ENDPOINT` | URL that receives the contact form as a JSON POST (e.g. Formspree). If unset, the form opens the visitor's mail client addressed to sales@securestor.io. Set it as a repository variable and pass it to the build step in `.github/workflows/deploy.yml`. |

Prices and plan features are in `components/Pricing.tsx`. See `docs/PRICING_AND_GTM.md` for the pricing rationale and launch plan.
