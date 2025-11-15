import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getProducts, addProduct, updateProduct, deleteProduct, Product } from '../lib/api';
import { Plus, Edit, Trash2, X } from 'lucide-react';

export function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    salePrice: '',
    description: '',
    image: '',
    category: 'Womens Clothing',
    sizes: '',
    colors: '',
    material: '',
    length: '',
    sleeveLength: '',
    details: '',
    style: '',
    onSale: false,
  });

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }
    const userData = JSON.parse(user);
    if (!userData.isAdmin) {
      navigate('/');
      return;
    }

    loadProducts();
  }, [navigate]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await getProducts() as Product[];
    setProducts(data);
    setLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData: Omit<Product, 'id'> = {
      name: formData.name,
      price: parseFloat(formData.price),
      salePrice: formData.salePrice ? parseFloat(formData.salePrice) : undefined,
      description: formData.description,
      image: formData.image || '/placeholder.svg?height=400&width=400',
      category: formData.category,
      size: formData.sizes.split(',').map(s => s.trim()).filter(Boolean),
      color: formData.colors.split(',').map(c => c.trim()).filter(Boolean),
      material: formData.material || undefined,
      length: formData.length || undefined,
      sleeveLength: formData.sleeveLength || undefined,
      details: formData.details.split(',').map(d => d.trim()).filter(Boolean),
      style: formData.style || undefined,
      onSale: formData.onSale,
    };

    if (editingProduct) {
      await updateProduct(editingProduct.id, productData);
    } else {
      await addProduct(productData);
    }

    setShowModal(false);
    setEditingProduct(null);
    resetForm();
    loadProducts();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      salePrice: product.salePrice?.toString() || '',
      description: product.description,
      image: product.image,
      category: product.category,
      sizes: product.size?.join(', ') || '',
      colors: product.color?.join(', ') || '',
      material: product.material || '',
      length: product.length || '',
      sleeveLength: product.sleeveLength || '',
      details: product.details?.join(', ') || '',
      style: product.style || '',
      onSale: product.onSale || false,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      salePrice: '',
      description: '',
      image: '',
      category: 'Womens Clothing',
      sizes: '',
      colors: '',
      material: '',
      length: '',
      sleeveLength: '',
      details: '',
      style: '',
      onSale: false,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <main className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <div className="flex gap-2">
            <Button onClick={() => { resetForm(); setEditingProduct(null); setShowModal(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading products...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="p-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                <p className="text-lg font-bold mb-4">
                  ${product.onSale && product.salePrice ? product.salePrice : product.price}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(product)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <Card className="w-full max-w-2xl p-6 my-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <Button variant="ghost" size="icon" onClick={() => { setShowModal(false); setEditingProduct(null); resetForm(); }}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  >
                    <option value="Womens Clothing">Womens Clothing</option>
                    <option value="Male Clothing">Male Clothing</option>
                    <option value="Female Shoewear">Female Shoewear</option>
                    <option value="Male Shoewear">Male Shoewear</option>
                    <option value="Children Clothing">Children Clothing</option>
                    <option value="Plus Size Clothing">Plus Size Clothing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Price</label>
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Sale Price (optional)</label>
                  <input
                    type="number"
                    name="salePrice"
                    step="0.01"
                    value={formData.salePrice}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="/placeholder.svg?height=400&width=400"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Sizes (comma separated)</label>
                  <input
                    type="text"
                    name="sizes"
                    value={formData.sizes}
                    onChange={handleInputChange}
                    placeholder="S, M, L, XL"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Colors (comma separated)</label>
                  <input
                    type="text"
                    name="colors"
                    value={formData.colors}
                    onChange={handleInputChange}
                    placeholder="Black, White, Blue"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Material</label>
                  <input
                    type="text"
                    name="material"
                    value={formData.material}
                    onChange={handleInputChange}
                    placeholder="Cotton, Leather, etc."
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Length</label>
                  <input
                    type="text"
                    name="length"
                    value={formData.length}
                    onChange={handleInputChange}
                    placeholder="Short, Knee Length, Long"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Sleeve Length</label>
                  <input
                    type="text"
                    name="sleeveLength"
                    value={formData.sleeveLength}
                    onChange={handleInputChange}
                    placeholder="Short Sleeve, Long Sleeve"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Style</label>
                  <input
                    type="text"
                    name="style"
                    value={formData.style}
                    onChange={handleInputChange}
                    placeholder="Casual, Elegant, Cute"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Details (comma separated)</label>
                  <input
                    type="text"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Zipper, Button, Pocket"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="onSale"
                      checked={formData.onSale}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-medium">On Sale</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button type="button" variant="outline" onClick={() => { setShowModal(false); setEditingProduct(null); resetForm(); }}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </main>
  );
}
