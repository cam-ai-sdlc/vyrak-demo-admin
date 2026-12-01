# React + TypeScript + Vite + shadcn/ui

This application features a Home page and a Products page with filtering and pagination.

## Features

- **Home Page** (`/`) - Landing page with navigation
- **Products Page** (`/products`) - Browse, filter, and view products
  - Filter products by name (case-insensitive)
  - Pagination (20 products per page)
  - View product details in a read-only modal
  - Loading, empty, and error states

## Project Structure

```
src/
├── pages/              - Route pages (Home, Products)
├── components/         
│   ├── ui/            - shadcn/ui primitives (Button, Input, Table, Dialog, Skeleton)
│   └── products/      - Product-specific components (ProductDialog)
├── api/               - Data fetching layer (products API)
├── hooks/             - React hooks (useProducts with React Query)
├── lib/               - Utilities (filtering, pagination, formatting)
├── data/              - Mock data (50 dummy products)
└── router.tsx         - React Router configuration
```

## Development

```bash
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Build for production
npm run typecheck  # Run TypeScript type checking
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
```

## Data Layer

Product data is currently served from a local mock (`src/data/products.ts`) wrapped with React Query for caching and state management.

### Backend Integration

To integrate with a real backend API:

1. Update `src/api/products.ts`:
   - Replace `fetchProducts()` implementation with an HTTP call
   - Update the `Product` type if the backend shape differs (e.g., price in cents, string IDs)
   - Add authentication headers if needed

2. Add environment variables in `.env` if needed:
   ```
   VITE_API_BASE_URL=https://api.example.com
   ```

The UI and filtering/pagination logic will work unchanged.

## Routes

- `/` - Home page
- `/products` - Products listing page

Navigation is available in the header on all pages.

## Adding UI Components

To add more shadcn components:

```bash
npx shadcn@latest add <component-name>
```

This will place the UI components in `src/components/ui/`.

## Deployment

The project includes a `public/_redirects` file for Cloudflare Pages SPA fallback routing. Direct navigation to `/products` will work correctly on Cloudflare Pages.

For other hosting platforms, ensure your server is configured to serve `index.html` for all routes.
