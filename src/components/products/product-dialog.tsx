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
        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              ID
            </label>
            <div className="text-sm">{product.id}</div>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              Name
            </label>
            <div className="text-sm">{product.name}</div>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              Price
            </label>
            <div className="text-sm">{formatPrice(product.price)}</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
