import { useState } from 'react'; // <-- Import useState
import { Link } from 'react-router-dom';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ShoppingCart, Star, Plus, Minus } from 'lucide-react';

// Interface updates
interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  color?: string[];
  onSale?: boolean;
  salePrice?: number;
  onAddToCart: (
    id: number,
    color: string | undefined,
    quantity: number
  ) => void;
}

export function ProductCard({
  id,
  name,
  price,
  image,
  category,
  color,
  onSale,
  salePrice,
  onAddToCart
}: ProductCardProps) {

  // --- Add Local State ---
  // Keep track of the selected color, defaulting to the first one
  const [selectedColor, setSelectedColor] = useState<string | undefined>(color?.[0]);
  // Keep track of quantity
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount)); // Prevent going below 1
  };
  // --- End of State ---

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {category}
          </p>
          <Link to={`/product/${id}`}>
            <h3 className="text-sm font-semibold text-foreground hover:text-accent transition-colors line-clamp-2">
              {name}
            </h3>
          </Link>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-accent text-accent"
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(128)</span>
        </div>

        {/* --- 5. Add Color Swatches --- */}
        {color && color.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium">Color:</span>
            {color.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                title={c}
                className={`h-5 w-5 rounded-full border-2 transition-all
                  ${selectedColor === c
                    ? 'ring-2 ring-offset-1 ring-primary' // Selected style
                    : 'border-muted-foreground/50' // Default style
                  }
                `}
                style={{ backgroundColor: c.toLowerCase() }} // Use color name
              />
            ))}
          </div>
        )}
        {/* --- End of Color Swatches --- */}

        <div className="flex items-center justify-between">
          <div className="flex items-end gap-2">
            {onSale && salePrice ? (
              <>
                {/* Original Price (Strikethrough) */}
                <span className="text-sm line-through text-muted-foreground">
                  R${price.toFixed(2)}
                </span>
                {/* Sale Price */}
                <span className="text-lg font-bold text-primary">
                  SALE: R${salePrice.toFixed(2)}
                </span>
              </>
            ) : (
              <>
                {/* Regular Price */}
                <span className="text-lg font-bold text-primary">
                  R${price.toFixed(2)}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">

            {/* --- 6. Add Quantity Selector --- */}
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(-1)}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-6 text-center text-sm">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {/* --- End of Quantity Selector --- */}

            <Button
              size="sm"
              // 7. Pass all 3 pieces of data
              onClick={() => onAddToCart(id, selectedColor, quantity)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}