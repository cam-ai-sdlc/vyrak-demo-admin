# React + TypeScript + Vite + shadcn/ui

This is a template for a new Vite project with React, TypeScript, and shadcn/ui.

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

## Pages

- `/` – Home (title only)
- `/products` – Products table with name filter, pagination (20 per page) and a read-only View modal

Filter and page are kept in component state (not in the URL).

## Product data

Products are currently 50 mock records in `src/data/products.ts`, served by `fetchProducts()` in `src/api/products.ts` and read through React Query (`src/hooks/use-products.ts`). To use a real backend, replace the body of `fetchProducts()` (and adjust the `Product` type/mapping); the UI does not change. Filtering and pagination run in the browser (`src/lib/products.ts`).

## Deployment

`public/_redirects` (`/* /index.html 200`) makes direct loads of `/products` serve the SPA on Cloudflare. If hosting on Workers static assets instead, set `not_found_handling = "single-page-application"` in the Wrangler config.
