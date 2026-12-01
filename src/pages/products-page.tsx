import { useState, useMemo } from "react"
import { useProducts } from "@/hooks/use-products"
import type { Product } from "@/api/products"
import { filterProducts, paginate, formatPrice, PAGE_SIZE } from "@/lib/products"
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

export default function ProductsPage() {
  const [filter, setFilter] = useState("")
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const { data: products, isLoading, isError } = useProducts()

  const filteredProducts = useMemo(() => {
    if (!products) return []
    return filterProducts(products, filter)
  }, [products, filter])

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE)

  // Clamp page to valid range
  const currentPage = Math.min(Math.max(1, page), totalPages || 1)

  const paginatedProducts = useMemo(() => {
    return paginate(filteredProducts, currentPage, PAGE_SIZE)
  }, [filteredProducts, currentPage])

  const handleFilterChange = (value: string) => {
    setFilter(value)
    setPage(1) // Reset to page 1 when filter changes
  }

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product)
    setDialogOpen(true)
  }

  const handlePreviousPage = () => {
    setPage((prev) => Math.max(1, prev - 1))
  }

  const handleNextPage = () => {
    setPage((prev) => Math.min(totalPages, prev + 1))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Products</h1>
      </div>

      <div className="max-w-sm">
        <Input
          type="text"
          placeholder="Filter by name"
          value={filter}
          onChange={(e) => handleFilterChange(e.target.value)}
        />
      </div>

      {isLoading && (
        <div className="space-y-2">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      )}

      {isError && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          Failed to load products. Please try again later.
        </div>
      )}

      {!isLoading && !isError && filteredProducts.length === 0 && (
        <div className="rounded-md border bg-muted/50 p-8 text-center text-sm text-muted-foreground">
          No products found.
        </div>
      )}

      {!isLoading && !isError && filteredProducts.length > 0 && (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="w-[100px]">Action</TableHead>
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
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewProduct(product)}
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

      <ProductDialog
        product={selectedProduct}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  )
}

