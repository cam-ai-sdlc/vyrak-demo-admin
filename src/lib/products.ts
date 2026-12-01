import type { Product } from "@/api/products"

export const PAGE_SIZE = 20

/**
 * Filters products by name (case-insensitive contains match).
 */
export function filterProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) {
    return products
  }
  const lowercaseQuery = query.toLowerCase()
  return products.filter((product) =>
    product.name.toLowerCase().includes(lowercaseQuery)
  )
}

/**
 * Paginates products for the given page (1-indexed).
 */
export function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE
  return items.slice(start, start + PAGE_SIZE)
}

/**
 * Formats a price in USD with two decimal places.
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

/**
 * Calculates the total number of pages for the given item count.
 */
export function getTotalPages(itemCount: number): number {
  return Math.ceil(itemCount / PAGE_SIZE)
}
