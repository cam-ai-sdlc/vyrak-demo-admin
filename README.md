# React + TypeScript + Vite + shadcn/ui

This is a demo admin application with React, TypeScript, Vite, and shadcn/ui.

## Getting Started

```bash
# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build

# Type check
npm run typecheck

# Lint
npm run lint
```

## Routes

- `/` - Home page
- `/products` - Products page with table, filter, and pagination

## Data

Product data is currently served from mock data in `src/data/products.ts` (50 dummy products). The data is fetched through React Query and cached.

### Integrating with a Backend

To connect to a real API, update `src/api/products.ts`:

1. Update the `Product` type if the backend shape differs (e.g., price in cents, string IDs)
2. Replace the `fetchProducts()` function with an HTTP call:

```tsx
export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/api/products')
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  return response.json()
}
```

The rest of the application (hooks, UI, filters, pagination) will continue to work without changes.

## Adding Components

To add shadcn components:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `src/components` directory.

## Using Components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```

## Deployment

The app is configured for Cloudflare Pages deployment with SPA fallback. The `public/_redirects` file ensures that all routes return `index.html` for client-side routing.

