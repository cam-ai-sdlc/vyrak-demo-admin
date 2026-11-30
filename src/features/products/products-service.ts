import { mockProducts } from "./mock-products"
import type { Product } from "./types"

const LATENCY_MS = 400

export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts.map((p) => ({ ...p }))), LATENCY_MS)
  })
}
