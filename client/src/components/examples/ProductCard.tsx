import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  const mockProduct = {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: '149.99'
  };

  return (
    <div className="max-w-sm p-4">
      <ProductCard 
        product={mockProduct} 
        onAddToCart={(id) => console.log('Added to cart:', id)} 
      />
    </div>
  );
}
