import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { processPayment, getProductById, Product } from '../lib/api';
import { ChevronLeft } from 'lucide-react';

interface CheckoutProps {
  onCartUpdate: () => void;
}

export function Checkout({ onCartUpdate }: CheckoutProps) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pix'>('card');
  const [loading, setLoading] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });

  const [pixData, setPixData] = useState({
    cpf: '',
  });

  // Mock cart total
  //const cart = localStorage.getItem('cart') || '[]';
  //const total = (cart ? JSON.parse(cart).length * 50 : 0) * 1.1;

  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const calculateTotal = async () => {
      setLoading(true); // Use your existing loading state
      const cartString = localStorage.getItem('cart') || '[]';

      console.log("Cart string from localStorage:", cartString);

      // This is my assumption, which is likely wrong
      const cartItems = JSON.parse(cartString) as { productId: number, quantity: number }[];

      // --- ADD THIS CONSOLE.LOG ---
      console.log("Parsed cart items:", cartItems);

      if (cartItems.length === 0) {
        setSubtotal(0);
        setTax(0);
        setTotal(0);
        setLoading(false);
        return;
      }

      let calculatedSubtotal = 0;
      try {
        // Loop through each item in the cart
        for (const item of cartItems) {
          // Use your API to get the real product data
          const product = await getProductById(item.productId);

          // Use the real price (or sale price if it exists)
          const price = product.onSale && product.salePrice ? product.salePrice : product.price;
          calculatedSubtotal += price * item.quantity;
        }

        const calculatedTax = calculatedSubtotal * 0.10; // 10% tax

        setSubtotal(calculatedSubtotal);
        setTax(calculatedTax);
        setTotal(calculatedSubtotal + calculatedTax);

      } catch (error) {
        console.error("Error calculating total:", error);
      } finally {
        setLoading(false);
      }
    };

    calculateTotal();
  }, []);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handlePixChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPixData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const paymentInfo = paymentMethod === 'card' ? cardData : pixData;
      const response = await processPayment({
        method: paymentMethod,
        ...paymentInfo,
        amount: total,
      }) as any;

      if (response.success) {
        setOrderId(response.orderId);
        setOrderCompleted(true);
        localStorage.setItem('cart', JSON.stringify([]));
        onCartUpdate();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (orderCompleted) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <div className="text-center space-y-6">
          <div className="h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
            <div className="h-8 w-8 rounded-full bg-accent"></div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Thank you for your purchase. Your order has been successfully processed.
          </p>
          <Card className="p-6 bg-muted/30 space-y-2">
            <p className="text-sm text-muted-foreground">Order ID</p>
            <p className="text-2xl font-bold text-foreground">{orderId}</p>
          </Card>
          <div className="pt-4 space-y-3">
            <Link to="/shop" className="block">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/" className="block">
              <Button variant="outline" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <Link to="/cart" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
        <ChevronLeft className="h-4 w-4" />
        Back to Cart
      </Link>

      <h1 className="text-4xl font-bold text-foreground mb-8">Checkout</h1>

      <div className="grid gap-8">
        {/* Order Summary */}
        <Card className="p-6 bg-muted/30">
          <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>


          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">R${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (10%)</span>
              <span className="font-semibold">R${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="text-accent">R${total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Payment Method Selection */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setPaymentMethod('card')}
              className={`p-4 border-2 rounded-lg transition-all ${paymentMethod === 'card'
                ? 'border-accent bg-accent/10'
                : 'border-border hover:border-accent/50'
                }`}
            >
              <div className="font-semibold text-foreground">Credit Card</div>
              <div className="text-xs text-muted-foreground mt-1">Visa, Mastercard</div>
            </button>
            <button
              onClick={() => setPaymentMethod('pix')}
              className={`p-4 border-2 rounded-lg transition-all ${paymentMethod === 'pix'
                ? 'border-accent bg-accent/10'
                : 'border-border hover:border-accent/50'
                }`}
            >
              <div className="font-semibold text-foreground">PIX</div>
              <div className="text-xs text-muted-foreground mt-1">Instant payment</div>
            </button>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {paymentMethod === 'card' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    name="cardHolder"
                    value={cardData.cardHolder}
                    onChange={handleCardChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardData.cardNumber}
                    onChange={handleCardChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardData.expiryDate}
                      onChange={handleCardChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      required
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={cardData.cvv}
                      onChange={handleCardChange}
                      placeholder="123"
                      maxLength={3}
                      required
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  CPF
                </label>
                <input
                  type="text"
                  name="cpf"
                  value={pixData.cpf}
                  onChange={handlePixChange}
                  placeholder="000.000.000-00"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  A PIX code will be generated for payment
                </p>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              {loading ? 'Processing...' : `Pay ${paymentMethod.toUpperCase()}`}
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
