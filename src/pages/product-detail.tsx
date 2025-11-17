import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { getProductById, getProducts, Product } from '../lib/api';
import { ProductCard } from '../components/product-card';
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react';

interface ProductDetailProps {
  onCartUpdate: () => void;
}

export function ProductDetail({ onCartUpdate }: ProductDetailProps) {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const productId = parseInt(id || '1');
        const data = await getProductById(productId);
        setProduct(data as Product);
        setSelectedColor((data as Product).color?.[0]);

        const allProducts = await getProducts() as Product[];
        const related = (allProducts as Product[])
          .filter((p) => p.category === (data as Product).category && p.id !== productId)
          .slice(0, 3);
        setRelatedProducts(related);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart);
    items.push({
      productId: product.id,
      quantity: quantity,
      color: selectedColor
    });
    localStorage.setItem('cart', JSON.stringify(items));
    onCartUpdate();
  };


  if (loading) {
    return <div className="text-center py-20">Loading product...</div>;
  }

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  // Price calculation
  const displayPrice = (product.onSale && product.salePrice
    ? product.salePrice
    : product.price
  ).toFixed(2);

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <Link to="/shop" className="text-accent hover:underline mb-6 inline-block">
        ← Back to Shop
      </Link>

      {/* Product Detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>

            {/* Price section */}
            <div className="flex items-end gap-2">
              {product.onSale && product.salePrice ? (
                <>
                  {/* Original Price (Strikethrough) */}
                  <span className="text-sm line-through text-muted-foreground">
                    R${product.price.toFixed(2)}
                  </span>
                  {/* Sale Price */}
                  <span className="text-lg font-bold text-primary">
                    SALE: R${product.salePrice.toFixed(2)}
                  </span>
                </>
              ) : (
                <>
                  {/* Regular Price */}
                  <span className="text-lg font-bold text-primary">
                    R${product.price.toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
              <span className="text-sm text-muted-foreground ml-1">(128)</span>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          {product.color && product.color.length > 0 && (
            <div className="space-y-3">
              <span className="text-sm font-semibold">Color: {selectedColor}</span>
              <div className="flex items-center gap-3">
                {product.color.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    title={c}
                    className={`h-8 w-8 rounded-full border-2 transition-all
                      ${selectedColor === c
                        ? 'ring-2 ring-offset-1 ring-primary'
                        : 'border-muted-foreground/50'
                      }
                    `}
                    style={{ backgroundColor: c.toLowerCase() }}
                  />
                ))}
              </div>
            </div>
          )}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Quantity:</label>
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleAddToCart}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-foreground">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                {...p}
                onAddToCart={(productId, color, quantity) => {
                  const cart = localStorage.getItem('cart') || '[]';
                  const items = JSON.parse(cart);
                  items.push({ productId, color, quantity }); // Pass all info
                  localStorage.setItem('cart', JSON.stringify(items));
                  onCartUpdate();
                }}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}