import productsData from "@/data/products.json"
import type {
  ListProductParams,
  ListProductResult,
  Product,
} from "@/types/product"

export const PAGE_SIZE = 20

const products: Product[] = productsData

/**
 * Single seam for product data. Reads a static JSON file today; replace the
 * body with an API call later without touching the hook or the page.
 */
export async function listProduct({
  name = "",
  page,
  pageSize = PAGE_SIZE,
}: ListProductParams): Promise<ListProductResult> {
  const needle = name.trim().toLowerCase()
  const filtered = products
    .filter((p) => p.name.toLowerCase().includes(needle))
    .sort((a, b) => a.id - b.id)

  const total = filtered.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount)
  const start = (current - 1) * pageSize

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page: current,
    pageCount,
  }
}
