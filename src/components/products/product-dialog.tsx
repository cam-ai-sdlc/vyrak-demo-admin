import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Product } from "@/api/products"
import { formatPrice } from "@/lib/products"

type ProductDialogProps = {
  product: Product | null
  onClose: () => void
}

/**
 * Read-only product details. Base UI's Dialog provides the close button,
 * outside-press dismissal and the Escape key handler.
 */
export function ProductDialog({ product, onClose }: ProductDialogProps) {
  return (
    <Dialog
      open={product !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose()
        }
      }}
    >
      <DialogContent>
        {product !== null && (
          <>
            <DialogHeader>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription>Product details</DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <dt className="text-muted-foreground">ID</dt>
              <dd>{product.id}</dd>
              <dt className="text-muted-foreground">Name</dt>
              <dd>{product.name}</dd>
              <dt className="text-muted-foreground">Price</dt>
              <dd>{formatPrice(product.price)}</dd>
            </dl>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default ProductDialog
