import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Receipt } from "@shared/schema";

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  receipt: Receipt | null;
}

export default function ReceiptModal({ isOpen, onClose, receipt }: ReceiptModalProps) {
  if (!receipt) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">Order Confirmed!</DialogTitle>
          <DialogDescription className="text-center">
            Thank you for your purchase. Your order has been received.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order Date</span>
              <span className="font-medium" data-testid="text-receipt-timestamp">
                {new Date(receipt.timestamp).toLocaleString()}
              </span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-semibold">Order Items</h4>
            {receipt.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm" data-testid={`receipt-item-${index}`}>
                <span>
                  {item.name} × {item.qty}
                </span>
                <span className="font-medium">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span data-testid="text-receipt-total">${receipt.total.toFixed(2)}</span>
          </div>
        </div>

        <Button 
          className="w-full" 
          onClick={onClose}
          data-testid="button-close-receipt"
        >
          Continue Shopping
        </Button>
      </DialogContent>
    </Dialog>
  );
}
