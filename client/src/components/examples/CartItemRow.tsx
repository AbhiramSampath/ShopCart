import CartItemRow from '../CartItemRow';

export default function CartItemRowExample() {
  const mockProduct = {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: '149.99'
  };

  return (
    <div className="max-w-2xl p-4">
      <CartItemRow 
        productId="1"
        product={mockProduct}
        qty={2}
        onUpdateQty={(id, qty) => console.log('Update qty:', id, qty)}
        onRemove={(id) => console.log('Remove:', id)}
      />
    </div>
  );
}
