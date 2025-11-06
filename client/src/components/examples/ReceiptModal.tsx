import { useState } from 'react';
import ReceiptModal from '../ReceiptModal';
import { Button } from '@/components/ui/button';

export default function ReceiptModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  const mockReceipt = {
    total: 299.98,
    timestamp: new Date().toISOString(),
    items: [
      { name: 'Premium Wireless Headphones', qty: 2, price: 149.99 }
    ]
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)}>Show Receipt</Button>
      <ReceiptModal 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        receipt={mockReceipt}
      />
    </div>
  );
}
