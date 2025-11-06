import CartView from '../CartView';

export default function CartViewExample() {
  const mockCart = {
    items: [
      {
        id: '1',
        productId: '1',
        qty: 2,
        product: { id: '1', name: 'Premium Wireless Headphones', price: '149.99' }
      },
      {
        id: '2',
        productId: '2',
        qty: 1,
        product: { id: '2', name: 'Smart Watch Pro', price: '299.99' }
      }
    ],
    total: 599.97
  };

  return (
    <CartView 
      cart={mockCart}
      onUpdateQty={(id, qty) => console.log('Update qty:', id, qty)}
      onRemove={(id) => console.log('Remove:', id)}
      onCheckout={() => console.log('Checkout clicked')}
      onContinueShopping={() => console.log('Continue shopping clicked')}
    />
  );
}
