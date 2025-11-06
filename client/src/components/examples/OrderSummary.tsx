import OrderSummary from '../OrderSummary';

export default function OrderSummaryExample() {
  return (
    <div className="max-w-sm p-4">
      <OrderSummary 
        subtotal={299.98}
        onCheckout={() => console.log('Proceed to checkout')}
      />
    </div>
  );
}
