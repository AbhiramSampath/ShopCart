import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./lib/queryClient";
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

type ViewMode = 'products' | 'cart' | 'checkout';

function AppContent() {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('products');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: cart } = useQuery<CartWithTotal>({
    queryKey: ['/api/cart'],
  });

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      const res = await apiRequest('POST', '/api/cart', { productId, qty: 1 });
      return res.json();
    },
    onSuccess: (_, productId) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      const product = products.find(p => p.id === productId);
      if (product) {
        toast({
          title: "Added to cart",
          description: `${product.name} has been added to your cart.`,
        });
      }
    },
  });

  const updateQtyMutation = useMutation({
    mutationFn: async ({ productId, qty }: { productId: string; qty: number }) => {
      if (qty === 0) {
        // Remove item if quantity is 0
        const res = await apiRequest('DELETE', `/api/cart/${productId}`);
        return res.json();
      }
      // Set exact quantity using PATCH
      const res = await apiRequest('PATCH', '/api/cart', { productId, qty });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (productId: string) => {
      const res = await apiRequest('DELETE', `/api/cart/${productId}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: "Item removed",
        description: "The item has been removed from your cart.",
      });
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (data: CheckoutData) => {
      const res = await apiRequest('POST', '/api/checkout', data);
      return res.json() as Promise<Receipt>;
    },
    onSuccess: (data: Receipt) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      setReceipt(data);
      setShowReceipt(true);
    },
  });

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate(productId);
  };

  const handleUpdateQty = (productId: string, newQty: number) => {
    updateQtyMutation.mutate({ productId, qty: newQty });
  };

  const handleRemoveItem = (productId: string) => {
    removeItemMutation.mutate(productId);
  };

  const handleCheckout = (data: CheckoutData) => {
    checkoutMutation.mutate(data);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
    setViewMode('products');
  };

  const cartItemCount = cart?.items.reduce((sum, item) => sum + item.qty, 0) || 0;
  const currentCart = cart || { items: [], total: 0 };

  if (productsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-muted-foreground">Loading products...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => setViewMode('cart')}
      />
      
      {viewMode === 'products' && (
        <ProductGrid 
          products={products}
          onAddToCart={handleAddToCart}
        />
      )}

      {viewMode === 'cart' && (
        <CartView
          cart={currentCart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveItem}
          onCheckout={() => setViewMode('checkout')}
          onContinueShopping={() => setViewMode('products')}
        />
      )}

      {viewMode === 'checkout' && (
        <CheckoutForm
          cart={currentCart}
          onSubmit={handleCheckout}
          isSubmitting={checkoutMutation.isPending}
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
