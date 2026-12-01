import type { Product } from "@/api/products"

export const PAGE_SIZE = 20

export function filterProducts(products: Product[], filter: string): Product[] {
  if (!filter.trim()) {
    return products
  }
  const lowerFilter = filter.toLowerCase()
  return products.filter((product) =>
    product.name.toLowerCase().includes(lowerFilter)
  )
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const startIndex = (page - 1) * pageSize
  return items.slice(startIndex, startIndex + pageSize)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}
