import { keepPreviousData, useQuery } from "@tanstack/react-query"

import { listProduct } from "@/lib/products"

export function useListProduct({ name, page }: { name: string; page: number }) {
  return useQuery({
    queryKey: ["products", "list", { name, page }],
    queryFn: () => listProduct({ name, page }),
    placeholderData: keepPreviousData,
  })
}
