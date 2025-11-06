import ProductGrid from '../ProductGrid';

export default function ProductGridExample() {
  const mockProducts = [
    { id: '1', name: 'Premium Wireless Headphones', price: '149.99' },
    { id: '2', name: 'Smart Watch Pro', price: '299.99' },
    { id: '3', name: 'Laptop Stand', price: '49.99' },
    { id: '4', name: 'USB-C Hub', price: '79.99' },
  ];

  return (
    <ProductGrid 
      products={mockProducts} 
      onAddToCart={(id) => console.log('Added to cart:', id)} 
    />
  );
}
