import CheckoutForm from '../CheckoutForm';

export default function CheckoutFormExample() {
  const mockCart = {
    items: [
      {
        id: '1',
        productId: '1',
        qty: 2,
        product: { id: '1', name: 'Premium Wireless Headphones', price: '149.99' }
      }
    ],
    total: 299.98
  };

  return (
    <CheckoutForm 
      cart={mockCart}
      onSubmit={(data) => console.log('Checkout submitted:', data)}
    />
  );
}
