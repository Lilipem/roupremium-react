import { useState, useEffect } from 'react';
import { ProductCard } from '../components/product-card';
import { Button } from '../components/ui/button';
import { getProducts } from '../lib/api';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ShopProps {
  onCartUpdate: () => void;
}

export function Shop({ onCartUpdate }: ShopProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts() as Product[];
        setProducts(data as Product[]);
        setFilteredProducts(data as Product[]);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === selectedCategory));
    }
  }, [selectedCategory, products]);

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const handleAddToCart = (productId: number) => {
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart);
    items.push({ productId, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(items));
    onCartUpdate();
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Shop</h1>
          <p className="text-muted-foreground">Browse our collection of premium products</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary hover:bg-primary/90 text-primary-foreground" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">Loading products...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
