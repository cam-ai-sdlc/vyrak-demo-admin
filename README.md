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

## Products page

`/products` lists products with a name filter and pages of 20. The filter and page live in the URL (`?name=...&page=...`). `/` is blank and unknown paths redirect to `/404`.

Product data comes from `listProduct` in `src/lib/products.ts`, which currently reads `src/data/products.json`. To switch to an API, replace the body of that function; the hook (`src/hooks/use-list-product.ts`) and page stay unchanged.

### Deploying to Cloudflare Pages

Build command `npm run build`, output directory `dist`. Do not add `public/404.html` or a `_redirects` catch-all: without a top-level `404.html`, Pages serves `index.html` for unknown paths so deep links work.
