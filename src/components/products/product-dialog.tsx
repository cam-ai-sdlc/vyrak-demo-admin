import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatPrice } from "@/lib/products"
import type { Product } from "@/api/products"

type ProductDialogProps = {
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
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-xs font-medium text-muted-foreground">ID</div>
            <div className="text-sm">{product.id}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-muted-foreground">
              Name
            </div>
            <div className="text-sm">{product.name}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-muted-foreground">
              Price
            </div>
            <div className="text-sm">{formatPrice(product.price)}</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
