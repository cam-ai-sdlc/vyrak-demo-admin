import { useQuery } from "@tanstack/react-query"

import { fetchProducts } from "@/api/products"

export const productsQueryKey = ["products"] as const

/**
 * Loads the full product catalog once per session-ish window and offers the
 * standard `useQuery` loading/error/retry state to the Products page.
 */
export function useProducts() {
  return useQuery({
    queryKey: productsQueryKey,
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
  })
}
