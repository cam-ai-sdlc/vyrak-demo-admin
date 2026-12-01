import { mockProducts } from "@/data/products"

export type Product = {
  id: number
  name: string
  price: number
}

/**
 * Fetches products from the data source.
 * Currently returns mock data. When integrating with a backend:
 * 1. Replace the mock data with an HTTP call
 * 2. Update the Product type if the backend shape differs
 * 3. Add any necessary mapping/transformation
 */
export async function fetchProducts(): Promise<Product[]> {
  // Add a small delay to simulate network request and make loading state visible
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockProducts
}
