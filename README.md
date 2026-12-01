# React + TypeScript + Vite + shadcn/ui

This is a Vite + React 19 + TypeScript app built with [shadcn/ui](https://ui.shadcn.com/)
(style `base-maia`, powered by [Base UI](https://base-ui.com/)), Tailwind CSS v4 and
React Router.

## Pages

Routing is defined in `src/router.tsx` with `createBrowserRouter`:

| Path        | Page                                 |
| ----------- | ------------------------------------ |
| `/`         | Home — title only                    |
| `/products` | Products — table, name filter, pages |

`src/App.tsx` is the shared layout: the "Home" / "Products" navigation plus the
route outlet.

## Product data

The catalog is currently a local mock:

- `src/data/products.ts` — 50 dummy products (`{ id, name, price }`, price in USD).
- `src/api/products.ts` — the `Product` type and `fetchProducts()`, which resolves
  the mock data after a short delay.
- `src/hooks/use-products.ts` — the TanStack Query hook used by the page.

Filtering, pagination (`PAGE_SIZE = 20`) and price formatting live in
`src/lib/products.ts`.

To connect a real backend, change only `fetchProducts()` (and the `Product`
mapping) in `src/api/products.ts`. The page, hook and helpers stay the same.

## Commands

```bash
npm run dev        # start the dev server
npm run build      # typecheck and build for production
npm run typecheck  # run TypeScript
npm run lint       # run ESLint
npm run format     # format TS/TSX with Prettier
npm run preview    # serve the production build
```

The app is a single-page application. `public/_redirects` (`/* /index.html 200`)
provides the fallback for direct loads such as `/products` on hosts that honour
Netlify-style redirects (for example Cloudflare Pages).

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `src/components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```
