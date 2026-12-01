import { products } from "@/data/products"

export interface Product {
  id: number
  name: string
  price: number
}

export async function fetchProducts(): Promise<Product[]> {
  // Add a small delay to simulate network request and make loading state visible
  await new Promise((resolve) => setTimeout(resolve, 300))
  return products
}
