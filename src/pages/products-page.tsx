import { useMemo, useState } from "react"
import { useProducts } from "@/hooks/use-products"
import {
  filterProducts,
  formatPrice,
  getTotalPages,
  paginate,
} from "@/lib/products"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ProductDialog } from "@/components/products/product-dialog"
import type { Product } from "@/api/products"

export function ProductsPage() {
  const [filter, setFilter] = useState("")
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const { data: products, isLoading, error } = useProducts()

  const filteredProducts = useMemo(() => {
    if (!products) return []
    return filterProducts(products, filter)
  }, [products, filter])

  const totalPages = getTotalPages(filteredProducts.length)

  // Clamp page to valid range
  const currentPage = Math.max(1, Math.min(page, totalPages || 1))

  const paginatedProducts = useMemo(() => {
    return paginate(filteredProducts, currentPage)
  }, [filteredProducts, currentPage])

  const handleFilterChange = (value: string) => {
    setFilter(value)
    setPage(1) // Reset to first page when filter changes
  }

  const handlePreviousPage = () => {
    setPage((p) => Math.max(1, p - 1))
  }

  const handleNextPage = () => {
    setPage((p) => Math.min(totalPages, p + 1))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-medium">Products</h1>
      </div>

      <div className="flex flex-col gap-4">
        <Input
          type="text"
          placeholder="Filter by name"
          value={filter}
          onChange={(e) => handleFilterChange(e.target.value)}
          className="max-w-sm"
        />

        {error && (
          <div className="rounded-4xl border border-destructive bg-destructive/10 p-4 text-sm text-destructive">
            Failed to load products. Please try again later.
          </div>
        )}

        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}

        {!isLoading && !error && filteredProducts.length === 0 && (
          <div className="rounded-4xl border border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            No products found
          </div>
        )}

        {!isLoading && !error && filteredProducts.length > 0 && (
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
                {paginatedProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.id}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{formatPrice(product.price)}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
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

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      <ProductDialog
        product={selectedProduct}
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null)
        }}
      />
    </div>
  )
}
