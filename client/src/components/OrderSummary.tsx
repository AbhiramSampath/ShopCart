import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface OrderSummaryProps {
  subtotal: number;
  onCheckout: () => void;
}

export default function OrderSummary({ subtotal, onCheckout }: OrderSummaryProps) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-base">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold" data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-base">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-sm text-muted-foreground">Calculated at checkout</span>
        </div>
        <Separator />
        <div className="flex justify-between text-lg">
          <span className="font-bold">Total</span>
          <span className="font-bold text-2xl" data-testid="text-total">${subtotal.toFixed(2)}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          size="lg"
          onClick={onCheckout}
          data-testid="button-proceed-checkout"
        >
          Proceed to Checkout
        </Button>
      </CardFooter>
    </Card>
  );
}
