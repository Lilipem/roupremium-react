import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getProductById, Product } from '../lib/api';
import { Trash2 } from 'lucide-react';

interface CartItem {
  productId: number;
  quantity: number;
  color?: string;
}

interface CartPageProps {
  onCartUpdate: () => void;
}

export function Cart({ onCartUpdate }: CartPageProps) {
  const [cartItems, setCartItems] = useState<(CartItem & { product?: Product })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCartItems = async () => {
      const cart = localStorage.getItem('cart') || '[]';
      const items = JSON.parse(cart) as CartItem[];

      const enrichedItems = await Promise.all(
        items.map(async (item) => {
          try {
            const product = await getProductById(item.productId);
            return { ...item, product: product as Product };
          } catch {
            return item;
          }
        })
      );

      setCartItems(enrichedItems);
      setLoading(false);
    };

    fetchCartItems();
  }, []);

  const handleRemove = (index: number) => {
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart) as CartItem[];
    items.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(items));
    setCartItems(cartItems.filter((_, i) => i !== index));
    onCartUpdate();
  };

  const handleQuantityChange = (index: number, quantity: number) => {
    if (quantity < 1) return;
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart) as CartItem[];
    items[index].quantity = quantity;
    localStorage.setItem('cart', JSON.stringify(items));
    const newItems = [...cartItems];
    newItems[index].quantity = quantity;
    setCartItems(newItems);
  };

  const total = cartItems.reduce((sum, item) => {
    if (!item.product) return sum; // Safety check in case product didn't load

    //If its a product on sale it uses the sale price
    const price = item.product.onSale && item.product.salePrice
      ? item.product.salePrice
      : item.product.price;

    return sum + price * item.quantity;
  }, 0);

  if (loading) {
    return <div className="text-center py-20">Loading cart...</div>;
  }

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>
        <Card className="p-12 text-center">
          <p className="text-lg text-muted-foreground mb-6">Your cart is empty</p>
          <a href="/search?category=All">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Continue Shopping
            </Button>
          </a>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, index) => {
            const itemPrice = item.product
              ? (item.product.onSale && item.product.salePrice ? item.product.salePrice : item.product.price)
              : 0;
            return (
              <Card key={index} className="p-4">
                <div className="flex gap-4">
                  {item.product && (
                    <>
                      <img
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{item.product.name}</h3>
                        {item.color && (
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            Color: {item.color}
                            <span
                              className="h-3 w-3 rounded-full border"
                              style={{ backgroundColor: item.color.toLowerCase() }}
                            />
                          </p>
                        )}
                        <div className="mt-2">
                          {item.product.onSale && item.product.salePrice ? (
                            <>
                              <span className="text-sm line-through text-muted-foreground">
                                R${item.product.price.toFixed(2)}
                              </span>
                              <span className="text-primary font-bold block"> {/* 'block' puts it on a new line */}
                                SALE: R${item.product.salePrice.toFixed(2)}
                              </span>
                            </>
                          ) : (
                            <span className="text-primary font-bold">
                              R${item.product.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(index, item.quantity - 1)}
                          >
                            −
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(index, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground mb-4">
                          R${(itemPrice * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemove(index)}
                          className="text-accent hover:text-accent/80"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-bold text-foreground">Order Summary</h2>
            <div className="space-y-2 border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">R${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-semibold">R${(total * 0.1).toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t border-border pt-4 flex justify-between">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-lg text-primary">
                R${(total * 1.1).toFixed(2)}
              </span>
            </div>
            <Link to="/checkout" className="block">
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Checkout
              </Button>
            </Link>
            <a href="/search?category=All" className="block">
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </a>
          </Card>
        </div>
      </div>
    </main>
  );
}
