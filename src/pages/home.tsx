import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

interface HomeProps {
  onCartUpdate: () => void;
}

export function Home({ onCartUpdate }: HomeProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts() as Product[];
        setProducts((data as Product[]).slice(0, 3));
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (productId: number) => {
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart);
    items.push({ productId, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(items));
    onCartUpdate();
  };

  const categories = [
    { name: 'Male Clothing', icon: '👕' },
    { name: 'Children Clothing', icon: '👖' },
    { name: 'Womens Clothing', icon: '👗' },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 to-transparent px-4 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Welcome to Roupremium
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Discover premium products curated for you. Shop clothing and more.
            </p>
            <a href="/search?category=All">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Shopping
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Shop by Category</h2>
            <p className="text-muted-foreground">Find exactly what you're looking for</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <a key={cat.name} href={`/search?category=${cat.name}`}>
                <div className="p-8 rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all cursor-pointer text-center space-y-4">
                  <div className="text-5xl">{cat.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground">Browse our collection</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Check out our most popular items</p>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading products...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          <div className="text-center pt-8">
            <a href="/search?category=All">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
