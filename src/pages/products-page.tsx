import { useMemo, useState } from "react"

import type { Product } from "@/api/products"
import { ProductDialog } from "@/components/products/product-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useProducts } from "@/hooks/use-products"
import {
  filterProducts,
  formatPrice,
  getTotalPages,
  paginate,
} from "@/lib/products"

export default function ProductsPage() {
  const { data, isPending, isError } = useProducts()
  const [filter, setFilter] = useState("")
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Product | null>(null)

  const filtered = useMemo(
    () => filterProducts(data ?? [], filter),
    [data, filter]
  )
  const totalPages = getTotalPages(filtered.length)
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const rows = paginate(filtered, currentPage)

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-medium">Products</h1>
      <Input
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value)
          setPage(1)
        }}
        placeholder="Filter by name"
        aria-label="Filter by name"
        className="max-w-sm"
      />

      {isError ? (
        <p role="alert" className="text-sm text-destructive">
          Products could not be loaded. Please try again later.
        </p>
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                Array.from({ length: 5 }, (_, i) => (
                  <TableRow key={i} aria-busy="true">
                    {Array.from({ length: 4 }, (_, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-5 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-8 text-center text-muted-foreground"
                  >
                    No products found
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.id}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{formatPrice(product.price)}</TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelected(product)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-end gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={isPending || currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
            >
              Previous
            </Button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={isPending || currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
