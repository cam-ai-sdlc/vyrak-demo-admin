import { mockProducts } from "@/data/products"

export type Product = {
  id: number
  name: string
  price: number
}

/**
 * Fetches all products.
 * Currently returns mock data. When the backend is ready, replace with an HTTP call.
 */
export async function fetchProducts(): Promise<Product[]> {
  // Simulate network delay for loading state visibility
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockProducts
}
