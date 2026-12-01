import { useMemo, useState } from "react"
import { useProducts } from "@/hooks/use-products"
import type { Product } from "@/api/products"
import {
  filterProducts,
  paginate,
  getTotalPages,
  formatPrice,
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

export function ProductsPage() {
  const { data: products, isLoading, error } = useProducts()
  const [filterText, setFilterText] = useState("")
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Filter products based on search text
  const filteredProducts = useMemo(() => {
    if (!products) return []
    return filterProducts(products, filterText)
  }, [products, filterText])

  // Calculate pagination
  const totalPages = getTotalPages(filteredProducts.length)

  // Clamp page to valid range
  const currentPage = Math.min(Math.max(1, page), totalPages)

  // Get paginated products
  const paginatedProducts = useMemo(() => {
    return paginate(filteredProducts, currentPage)
  }, [filteredProducts, currentPage])

  // Handle filter change - reset to page 1
  const handleFilterChange = (value: string) => {
    setFilterText(value)
    setPage(1)
  }

  // Handle view product
  const handleView = (product: Product) => {
    setSelectedProduct(product)
    setDialogOpen(true)
  }

  // Handle dialog close
  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open)
    if (!open) {
      setSelectedProduct(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
      </div>

      {/* Filter Input */}
      <div className="max-w-sm">
        <Input
          type="text"
          placeholder="Filter by name"
          value={filterText}
          onChange={(e) => handleFilterChange(e.target.value)}
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          Failed to load products. Please try again later.
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && filteredProducts.length === 0 && (
        <div className="rounded-lg border border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
          No products found.
        </div>
      )}

      {/* Table */}
      {!isLoading && !error && filteredProducts.length > 0 && (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{formatPrice(product.price)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(product)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Product Dialog */}
      <ProductDialog
        product={selectedProduct}
        open={dialogOpen}
        onOpenChange={handleDialogClose}
      />
    </div>
  )
}

