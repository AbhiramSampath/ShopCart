import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@shared/schema";

interface CartItemRowProps {
  productId: string;
  product: Product;
  qty: number;
  onUpdateQty: (productId: string, newQty: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItemRow({ productId, product, qty, onUpdateQty, onRemove }: CartItemRowProps) {
  const itemTotal = parseFloat(product.price) * qty;

  return (
    <div className="flex gap-4 py-4 border-b last:border-b-0" data-testid={`cart-item-${productId}`}>
      <div className="w-20 h-20 md:w-24 md:h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
        <div className="text-3xl">📦</div>
      </div>
      
      <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-base" data-testid={`text-cart-item-name-${productId}`}>
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            ${parseFloat(product.price).toFixed(2)} each
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQty(productId, Math.max(1, qty - 1))}
              data-testid={`button-decrease-qty-${productId}`}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-8 text-center font-semibold" data-testid={`text-qty-${productId}`}>
              {qty}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQty(productId, qty + 1)}
              data-testid={`button-increase-qty-${productId}`}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          <p className="font-bold min-w-[80px] text-right" data-testid={`text-item-total-${productId}`}>
            ${itemTotal.toFixed(2)}
          </p>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(productId)}
            data-testid={`button-remove-${productId}`}
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </div>
    </div>
  );
}
