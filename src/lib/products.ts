import type { Product } from "@/api/products"

/** Number of products shown per page. */
export const PAGE_SIZE = 20

/**
 * Returns the products whose name contains `filter`, ignoring case.
 * An empty (or whitespace-only) filter returns every product.
 */
export function filterProducts(
  products: readonly Product[],
  filter: string
): Product[] {
  const term = filter.trim().toLowerCase()

  if (term === "") {
    return [...products]
  }

  return products.filter((product) => product.name.toLowerCase().includes(term))
}

/** Slices `items` to the requested 1-based page. */
export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number = PAGE_SIZE
): T[] {
  const start = (page - 1) * pageSize

  if (start < 0) {
    return items.slice(0, pageSize)
  }

  return items.slice(start, start + pageSize)
}

/** Total number of pages for `totalItems`; always at least one. */
export function getTotalPages(
  totalItems: number,
  pageSize: number = PAGE_SIZE
): number {
  return Math.max(1, Math.ceil(totalItems / pageSize))
}

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

/** Formats a price in dollars, for example `$1,234.50`. */
export function formatPrice(price: number): string {
  return usdFormatter.format(price)
}
