import { PRODUCTS } from "@/data/products"

export type Product = {
  id: number
  name: string
  /** Price in US dollars. */
  price: number
}

/**
 * Returns all products. Currently backed by local mock data; replace the body
 * with a real HTTP call (and map the response to `Product`) when the backend exists.
 */
export async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return PRODUCTS
}
