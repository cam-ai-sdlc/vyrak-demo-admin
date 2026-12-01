import { PRODUCTS } from "@/data/products"

export type Product = {
  id: number
  name: string
  price: number
}

const MOCK_LATENCY_MS = 300

/**
 * Loads the full product catalog.
 *
 * Until the backend exists this resolves the local mock data. When a real API
 * is available, only this function (and the `Product` mapping) should change.
 */
export async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS))

  return PRODUCTS
}
