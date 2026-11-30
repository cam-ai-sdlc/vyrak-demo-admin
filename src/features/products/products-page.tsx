import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

import { ProductDetailDialog } from "./product-detail-dialog"
import { ProductsTable } from "./products-table"
import type { Product } from "./types"
import { useProducts } from "./use-products"

export function ProductsPage() {
  const { status, products, retry } = useProducts()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 p-6">
      <h1 className="text-xl font-medium">Products</h1>
      {status === "loading" && (
        <div className="flex flex-col gap-2" aria-label="Loading products">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="flex flex-col items-start gap-2">
          <p>Something went wrong while loading products.</p>
          <Button onClick={retry}>Retry</Button>
        </div>
      )}
      {status === "success" && products.length === 0 && (
        <p className="text-muted-foreground">No products yet</p>
      )}
      {status === "success" && products.length > 0 && (
        <ProductsTable products={products} onView={setSelectedProduct} />
      )}
      <ProductDetailDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  )
}
