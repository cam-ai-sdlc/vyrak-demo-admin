# React + TypeScript + Vite + shadcn/ui

This is a React application with TypeScript, Vite, and shadcn/ui components, featuring product browsing and filtering.

## Features

- **Home page** (`/`) - Landing page
- **Products page** (`/products`) - Browse, filter and view products
  - Filter products by name (case-insensitive search)
  - Pagination (20 products per page)
  - View product details in a modal

## Project Structure

```
src/
├── pages/              - Route pages
│   ├── home-page.tsx
│   └── products-page.tsx
├── components/
│   ├── ui/            - shadcn UI primitives
│   └── products/      - Product-specific components
├── data/              - Mock data (products.ts)
├── api/               - Data fetching layer
├── hooks/             - React Query hooks
├── lib/               - Utility functions
└── router.tsx         - Route configuration
```

## Development

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run typecheck  # Run TypeScript checks
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
```

## Data Layer

Products are currently loaded from mock data in `src/data/products.ts`. To integrate with a real backend:

1. Update `src/api/products.ts`:
   - Modify the `fetchProducts()` function to call your API endpoint
   - Update the `Product` type if the backend shape differs (e.g., price in cents, string IDs)
   - Add any necessary data mapping

2. The rest of the application will continue to work without changes, as filtering and pagination are handled client-side.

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

