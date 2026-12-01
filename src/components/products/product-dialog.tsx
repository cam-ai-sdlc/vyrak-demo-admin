import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Product } from "@/api/products"
import { formatPrice } from "@/lib/products"

interface ProductDialogProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductDialog({
  product,
  open,
  onOpenChange,
}: ProductDialogProps) {
  if (!product) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              ID
            </label>
            <p className="text-sm">{product.id}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Name
            </label>
            <p className="text-sm">{product.name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Price
            </label>
            <p className="text-sm">{formatPrice(product.price)}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
