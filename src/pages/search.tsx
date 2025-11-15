import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/product-card';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { X, SlidersHorizontal } from 'lucide-react';
import { getProducts, Product } from '../lib/api';

interface SearchProps {
  onCartUpdate: () => void;
}

export function Search({ onCartUpdate }: SearchProps) {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedLength, setSelectedLength] = useState('');
  const [selectedSleeveLength, setSelectedSleeveLength] = useState('');
  const [selectedDetails, setSelectedDetails] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [onSaleOnly, setOnSaleOnly] = useState(searchParams.get('onSale') === 'true');

  const searchQuery = searchParams.get('q') || '';

  const categories = [
    "Womens Clothing",
    "Male Clothing",
    "Female Shoewear",
    "Male Shoewear",
    "Children Clothing",
    "Plus Size Clothing"
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "1X", "2X", "3X", "4X", "4", "6", "8", "10", "12", "5", "6", "7", "8", "9", "10", "11", "12", "28", "30", "32", "34", "36"];
  const colors = ["Black", "White", "Blue", "Red", "Pink", "Navy", "Gray", "Brown", "Beige", "Green", "Yellow", "Burgundy", "Coral"];
  const materials = ["Cotton", "Silk", "Denim", "Wool", "Leather", "Canvas", "Mesh", "Polyester", "Jersey", "Rayon"];
  const lengths = ["Short", "Regular", "Knee Length", "Long", "N/A"];
  const sleeveLengths = ["Sleeveless", "Short Sleeve", "3/4 Sleeve", "Long Sleeve", "N/A"];
  const details = ["Zipper", "Button", "Pocket"];
  const styles = ["Casual", "Elegant", "Cute"];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const filters: any = {};
        if (selectedCategory && selectedCategory !== 'All') {
          filters.category = selectedCategory;
        }
        if (selectedSize) filters.size = selectedSize;
        if (selectedColor) filters.color = selectedColor;
        if (selectedMaterial) filters.material = selectedMaterial;
        if (selectedLength) filters.length = selectedLength;
        if (selectedSleeveLength) filters.sleeveLength = selectedSleeveLength;
        if (selectedDetails) filters.details = selectedDetails;
        if (selectedStyle) filters.style = selectedStyle;
        if (onSaleOnly) filters.onSale = true;

        const data = await getProducts(searchQuery, filters);
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedCategory, selectedSize, selectedColor, selectedMaterial, selectedLength, selectedSleeveLength, selectedDetails, selectedStyle, onSaleOnly]);

  const handleAddToCart = (
    productId: number,
    color: string | undefined,
    quantity: number
  ) => {
    const cart = localStorage.getItem('cart') || '[]';
    const items = JSON.parse(cart);
    items.push({ productId, color, quantity });

    localStorage.setItem('cart', JSON.stringify(items));
    onCartUpdate();
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSize('');
    setSelectedColor('');
    setSelectedMaterial('');
    setSelectedLength('');
    setSelectedSleeveLength('');
    setSelectedDetails('');
    setSelectedStyle('');
    setOnSaleOnly(false);
  };

  const FilterSection = ({ title, options, selected, onSelect }: any) => (
    <div className="space-y-2">
      <h3 className="font-semibold text-sm text-foreground">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((option: string) => (
          <Button
            key={option}
            size="sm"
            variant={selected === option ? "default" : "outline"}
            onClick={() => onSelect(selected === option ? '' : option)}
            className="text-xs"
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
          <Card className="p-4 space-y-6 sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Filters</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-xs"
              >
                Clear All
              </Button>
            </div>

            <FilterSection
              title="Category"
              options={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />

            <div className="space-y-2">
              <Button
                variant={onSaleOnly ? "default" : "outline"}
                onClick={() => setOnSaleOnly(!onSaleOnly)}
                className="w-full"
              >
                On Sale Only
              </Button>
            </div>

            <FilterSection title="Size" options={sizes} selected={selectedSize} onSelect={setSelectedSize} />
            <FilterSection title="Color" options={colors} selected={selectedColor} onSelect={setSelectedColor} />
            <FilterSection title="Material" options={materials} selected={selectedMaterial} onSelect={setSelectedMaterial} />
            <FilterSection title="Length" options={lengths} selected={selectedLength} onSelect={setSelectedLength} />
            <FilterSection title="Sleeve Length" options={sleeveLengths} selected={selectedSleeveLength} onSelect={setSelectedSleeveLength} />
            <FilterSection title="Details" options={details} selected={selectedDetails} onSelect={setSelectedDetails} />
            <FilterSection title="Style" options={styles} selected={selectedStyle} onSelect={setSelectedStyle} />
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">
                {searchQuery ? `Search Results for "${searchQuery}"` : onSaleOnly ? 'On Sale' : selectedCategory || 'All Products'}
              </h1>
              <p className="text-muted-foreground">{products.length} products found</p>
            </div>

            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products found matching your criteria.</p>
              <Button onClick={clearFilters} className="mt-4">Clear Filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  price={product.onSale && product.salePrice ? product.salePrice : product.price}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
