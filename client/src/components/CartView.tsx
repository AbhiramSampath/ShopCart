import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import CartItemRow from "./CartItemRow";
import OrderSummary from "./OrderSummary";
import type { CartWithTotal } from "@shared/schema";

interface CartViewProps {
  cart: CartWithTotal;
  onUpdateQty: (productId: string, newQty: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export default function CartView({ cart, onUpdateQty, onRemove, onCheckout, onContinueShopping }: CartViewProps) {
  if (cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Add some products to get started!</p>
        <Button onClick={onContinueShopping} data-testid="button-continue-shopping">
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Shopping Cart</h2>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card border rounded-lg p-4 md:p-6">
            {cart.items.map((item) => (
              <CartItemRow
                key={item.id}
                productId={item.productId}
                product={item.product}
                qty={item.qty}
                onUpdateQty={onUpdateQty}
                onRemove={onRemove}
              />
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <OrderSummary subtotal={cart.total} onCheckout={onCheckout} />
        </div>
      </div>
    </div>
  );
}
