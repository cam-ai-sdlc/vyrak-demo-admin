import { products } from "@/data/products"

export type Product = {
  id: number
  name: string
  /** Price in US dollars. */
  price: number
}

/**
 * Mock data source. Replace the body with a real HTTP call when the backend
 * exists (and remove the delay); the hook and UI stay unchanged.
 */
export async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return products
}
