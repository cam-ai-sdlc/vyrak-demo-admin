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

const LOADING_ROW_COUNT = 5
const EMPTY_PRODUCTS: Product[] = []

export function ProductsPage() {
  const { data, isPending, isError, refetch } = useProducts()
  const [filter, setFilter] = useState("")
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const products = data ?? EMPTY_PRODUCTS
  const filteredProducts = useMemo(
    () => filterProducts(products, filter),
    [products, filter]
  )
  const totalPages = getTotalPages(filteredProducts.length)
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const visibleProducts = useMemo(
    () => paginate(filteredProducts, currentPage),
    [filteredProducts, currentPage]
  )

  function handleFilterChange(nextFilter: string) {
    setFilter(nextFilter)
    setPage(1)
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Products</h1>
        <p className="text-sm text-muted-foreground">
          Browse the product catalog.
        </p>
      </div>

      <Input
        type="search"
        placeholder="Filter by name"
        aria-label="Filter products by name"
        value={filter}
        onChange={(event) => handleFilterChange(event.target.value)}
        className="max-w-sm"
      />

      {isPending && (
        <p className="sr-only" role="status">
          Loading products…
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="w-32">Price</TableHead>
              <TableHead className="w-24 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending &&
              Array.from({ length: LOADING_ROW_COUNT }, (_, index) => (
                <TableRow key={index} aria-hidden="true">
                  <TableCell>
                    <Skeleton className="h-4 w-8" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-48" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="ml-auto h-8 w-16" />
                  </TableCell>
                </TableRow>
              ))}

            {!isPending && isError && (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center">
                  <div
                    role="alert"
                    className="flex flex-col items-center gap-3"
                  >
                    <p className="text-muted-foreground">
                      Could not load products. Please try again.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void refetch()}
                    >
                      Try again
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {!isPending && !isError && visibleProducts.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-10 text-center text-muted-foreground"
                >
                  No products found
                </TableCell>
              </TableRow>
            )}

            {!isPending &&
              !isError &&
              visibleProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell className="whitespace-normal">
                    {product.name}
                  </TableCell>
                  <TableCell>{formatPrice(product.price)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProduct(product)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      {!isPending && !isError && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <ProductDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  )
}

export default ProductsPage
