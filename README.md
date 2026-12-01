# React + TypeScript + Vite + shadcn/ui

This is an admin application built with React 19, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui (base-maia style).

## Features

- **Home page** (`/`) - Landing page
- **Products page** (`/products`) - Browse, filter, and view products
  - Table with ID, Name, Price columns
  - Case-insensitive name filter
  - Pagination (20 items per page)
  - View product details in a modal
  - Loading, empty, and error states

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Format code
npm run format

# Build for production
npm run build
```

## Project Structure

```
src/
├── api/            - Data fetching functions
├── components/     - React components
│   ├── products/   - Product-specific components
│   └── ui/         - shadcn/ui primitives
├── data/           - Mock data
├── hooks/          - Custom React hooks
├── lib/            - Utility functions
└── pages/          - Page components
```

## Mock Data

Currently using 50 dummy products from `src/data/products.ts`. To integrate with a real backend:

1. Update `src/api/products.ts` - replace `fetchProducts()` with an HTTP call
2. Update the `Product` type if the backend shape differs
3. Add any necessary mapping or transformation

The rest of the application will continue to work without changes.

## Adding components

To add more shadcn/ui components:

```bash
npx shadcn@latest add <component-name>
```

This will place the UI components in the `src/components/ui` directory.

## Deployment

This is a Single Page Application (SPA) configured for Cloudflare Pages. The `public/_redirects` file ensures direct navigation to routes like `/products` works correctly.

For Cloudflare Workers with static assets, add this to your `wrangler.toml`:

```toml
[site]
not_found_handling = "single-page-application"
```

