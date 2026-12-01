import type { Product } from "@/api/products"

export const PAGE_SIZE = 20

export function filterProducts(items: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter((p) => p.name.toLowerCase().includes(q))
}

export function totalPages(count: number, pageSize = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(count / pageSize))
}

/** Returns the items of the 1-based page, clamped to the valid range. */
export function paginate<T>(
  items: T[],
  page: number,
  pageSize = PAGE_SIZE
): T[] {
  const current = Math.min(
    Math.max(1, page),
    totalPages(items.length, pageSize)
  )
  return items.slice((current - 1) * pageSize, current * pageSize)
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function formatPrice(price: number): string {
  return usd.format(price)
}
