# Copilot Instructions

## Project setup

- This is a Next.js 14 App Router storefront written in TypeScript and React 18. Run commands from `edilma/` (the directory containing `package.json`).
- Use Node.js 18.17+ and npm 10.9.9. Install reproducibly with `npm ci`.
- The UI is in Brazilian Portuguese; keep user-facing copy, currency formatting, metadata, and identifiers consistent with that locale.

## Build, lint, and test

- Development server: `npm run dev` (http://localhost:3000).
- Production build/static export: `npm run build`; its prebuild hook clears the generated `.next/` cache to avoid a Windows/OneDrive reparse-point error, and `next.config.mjs` sets `output: 'export'` to write the site to `out/`.
- TypeScript check: `npm run check`.
- Lint: `npm run lint` (uses `.eslintrc.json` extending `next/core-web-vitals`).
- Preview a built static export: `npm start` is configured for `next start`, but static-export deployments should serve `out/` instead.
- There is currently no test runner or test script. Do not invent a test command; add or run a test only after a framework is introduced.
- `.github/mcp.json` configures the Playwright MCP server; it requires Node.js 20 or newer.
- `scripts/prepare-gallery.cjs` discovers images in `public/images/` for the static gallery manifest during `npm run dev` and `npm run build`.

## Architecture

- `app/page.tsx` is the storefront entry and contains the catalog, customization modal, cart drawer, responsive navigation, WhatsApp checkout, and most page state.
- `app/layout.tsx` defines the root HTML language, global CSS import, metadata, favicon, Open Graph, and Twitter metadata.
- `app/globals.css` is the main styling system. It combines a small Tailwind CSS setup with a large custom CSS implementation and responsive rules. The page uses custom class names rather than a component library or utility-heavy markup.
- `next.config.mjs` exports the app as static HTML under `out/`; do not rely on Next.js server routes, server actions, API routes, databases, or runtime server state.
- `public/` contains static assets such as the Edilma brand mark.
- Product data is currently in-memory in `app/page.tsx`; there is no catalog service or product CMS.
- Checkout is a WhatsApp handoff. The cart builds an encoded Portuguese order message and opens `https://wa.me/5583981417995` with `window.open`.

## State and data conventions

- `app/page.tsx` is a `'use client'` component. Keep browser-only interactions inside client components.
- The cart is persisted to browser `localStorage`; selection/modals, customization form, mobile menu, and toast remain ephemeral React state. Orders and selected artwork are not sent to a backend.
- `CartItem` tracks a unique line ID, product snapshot, quantity, personalization note, and selected filename. Quantity changes target the line ID so differently customized copies of one product remain independent; zero quantity removes that line.
- `toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })` is the standard for displaying prices.
- Personalization file inputs are not uploaded by the site: retain only `fileName`, tell the customer in the UI, and include that name in the WhatsApp message. The actual file must be sent by the customer in the conversation.
- There is no payment processing. Preserve the "estimated subtotal" and WhatsApp confirmation flow unless explicitly changing the commerce backend.

## UI conventions

- Continue the existing cream, terracotta/coral, green, and dark-ink visual palette, with the serif/sans font variables defined in `app/globals.css`.
- Responsive behavior is primarily controlled by CSS breakpoints in `app/globals.css`, especially at `760px` and `390px`; edit the existing CSS rather than introducing a parallel layout system.
- Preserve semantic landmarks and accessible labels on icon-only buttons, dialogs, overlays, navigation, and file inputs.
- The shirt, mug, and hero use local product photos; the gift-kit reference and social metadata still use Unsplash URLs. Keep remote images working under static export; Next.js image optimization is not configured and the current markup uses plain `<img>` elements.
- Contact details and contact copy may appear in the page and README. If changed, update the visible WhatsApp/email links consistently rather than introducing new contact configuration scattered through unrelated code.
