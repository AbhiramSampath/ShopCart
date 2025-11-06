import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import CartView from "@/components/CartView";
import CheckoutForm from "@/components/CheckoutForm";
import ReceiptModal from "@/components/ReceiptModal";
import type { Product, CartWithTotal, CheckoutData, Receipt } from "@shared/schema";

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Wireless Headphones', price: '149.99' },
  { id: '2', name: 'Smart Watch Pro', price: '299.99' },
  { id: '3', name: 'Laptop Stand Aluminum', price: '49.99' },
  { id: '4', name: 'USB-C Hub 7-in-1', price: '79.99' },
  { id: '5', name: 'Mechanical Keyboard RGB', price: '129.99' },
  { id: '6', name: 'Wireless Mouse Ergonomic', price: '59.99' },
  { id: '7', name: 'Webcam 4K HD', price: '89.99' },
  { id: '8', name: 'Portable SSD 1TB', price: '119.99' },
];

type ViewMode = 'products' | 'cart' | 'checkout';

function AppContent() {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('products');
  const [cart, setCart] = useState<CartWithTotal>({ items: [], total: 0 });
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const calculateTotal = (items: CartWithTotal['items']) => {
    return items.reduce((sum, item) => sum + parseFloat(item.product.price) * item.qty, 0);
  };

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    setCart(prevCart => {
      const existingItem = prevCart.items.find(item => item.productId === productId);
      let newItems;

      if (existingItem) {
        newItems = prevCart.items.map(item =>
          item.productId === productId
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        newItems = [
          ...prevCart.items,
          {
            id: `cart-${Date.now()}`,
            productId,
            qty: 1,
            product
          }
        ];
      }

      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    });

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleUpdateQty = (productId: string, newQty: number) => {
    setCart(prevCart => {
      const newItems = prevCart.items.map(item =>
        item.productId === productId
          ? { ...item, qty: newQty }
          : item
      );
      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(item => item.productId !== productId);
      return {
        items: newItems,
        total: calculateTotal(newItems)
      };
    });

    toast({
      title: "Item removed",
      description: "The item has been removed from your cart.",
    });
  };

  const handleCheckout = (data: CheckoutData) => {
    const newReceipt: Receipt = {
      total: cart.total,
      timestamp: new Date().toISOString(),
      items: cart.items.map(item => ({
        name: item.product.name,
        qty: item.qty,
        price: parseFloat(item.product.price)
      }))
    };

    setReceipt(newReceipt);
    setCart({ items: [], total: 0 });
    setShowReceipt(true);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
    setViewMode('products');
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => setViewMode('cart')}
      />
      
      {viewMode === 'products' && (
        <ProductGrid 
          products={mockProducts}
          onAddToCart={handleAddToCart}
        />
      )}

      {viewMode === 'cart' && (
        <CartView
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveItem}
          onCheckout={() => setViewMode('checkout')}
          onContinueShopping={() => setViewMode('products')}
        />
      )}

      {viewMode === 'checkout' && (
        <CheckoutForm
          cart={cart}
          onSubmit={handleCheckout}
        />
      )}

      <ReceiptModal
        isOpen={showReceipt}
        onClose={handleCloseReceipt}
        receipt={receipt}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
