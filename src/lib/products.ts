import type { Product } from "@/api/products"

export const PAGE_SIZE = 20

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function formatPrice(price: number): string {
  return priceFormatter.format(price)
}

export function filterProducts(products: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter((p) => p.name.toLowerCase().includes(q))
}

export function getTotalPages(total: number, pageSize = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / pageSize))
}

/** `page` is 1-based. */
export function paginate<T>(
  items: T[],
  page: number,
  pageSize = PAGE_SIZE
): T[] {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}
