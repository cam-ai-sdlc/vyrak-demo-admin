import type { Product } from "@/api/products"

export const PAGE_SIZE = 20

/**
 * Filters products by name (case-insensitive contains match)
 */
export function filterProducts(
  products: Product[],
  filterText: string
): Product[] {
  if (!filterText.trim()) {
    return products
  }

  const lowerFilter = filterText.toLowerCase()
  return products.filter((product) =>
    product.name.toLowerCase().includes(lowerFilter)
  )
}

/**
 * Paginates products for a given page number
 */
export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE): T[] {
  const startIndex = (page - 1) * pageSize
  return items.slice(startIndex, startIndex + pageSize)
}

/**
 * Calculates total pages for pagination
 */
export function getTotalPages(itemCount: number, pageSize = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(itemCount / pageSize))
}

/**
 * Formats a price in USD
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}
