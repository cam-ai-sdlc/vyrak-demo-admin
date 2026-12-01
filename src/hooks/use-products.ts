import { useQuery } from "@tanstack/react-query"
import { fetchProducts } from "@/api/products"

/**
 * Hook to fetch products using React Query.
 * Provides loading, error, and data states.
 */
export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}
