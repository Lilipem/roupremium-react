'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star } from 'lucide-react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  onAddToCart: (id: number) => void;
}

export function ProductCard({
  id,
  name,
  price,
  image,
  category,
  onAddToCart
}: ProductCardProps) {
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
          <Link href={`/product/${id}`}>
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
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            R${price.toFixed(2)}
          </span>
          <Button
            size="sm"
            onClick={() => onAddToCart(id)}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
