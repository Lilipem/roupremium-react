const API_BASE_URL = 'http://localhost:3000';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  size?: string[];
  color?: string[];
  material?: string;
  length?: string;
  sleeveLength?: string;
  details?: string[];
  style?: string;
  onSale?: boolean;
  salePrice?: number;
}

/**
 * Get all products with optional search and filters
 */
export async function getProducts(
  searchTerm: string = '', 
  filters: {
    category?: string;
    size?: string;
    color?: string;
    material?: string;
    length?: string;
    sleeveLength?: string;
    details?: string;
    style?: string;
    onSale?: boolean;
  } = {}
): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    
    if (searchTerm) {
      params.append('search', searchTerm);
    }
    
    // Add all filters to query params
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });
    
    const response = await fetch(`${API_BASE_URL}/products?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

/**
 * Get a single product by ID
 */
export async function getProductById(id: number): Promise<Product> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    
    if (!response.ok) {
      throw new Error('Product not found');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

/**
 * Register a new user
 */
export async function registerUser(
  email: string, 
  password: string, 
  name: string
): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, name }),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, message: 'An error occurred during registration' };
  }
}

/**
 * Login user
 */
export async function loginUser(
  email: string, 
  password: string
): Promise<{ 
  success: boolean; 
  user?: { email: string; name: string; isAdmin?: boolean }; 
  message?: string 
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, message: 'An error occurred during login' };
  }
}

/**
 * Process payment
 */
export async function processPayment(paymentData: {
  method: 'card' | 'pix';
  amount: number;
  cardNumber?: string;
  cardHolder?: string;
  expiryDate?: string;
  cvv?: string;
  cpf?: string;
}): Promise<{ success: boolean; message: string; orderId?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/payment/process`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error processing payment:', error);
    return { success: false, message: 'An error occurred during payment processing' };
  }
}

/**
 * Add a new product (Admin only)
 */
export async function addProduct(
  product: Omit<Product, 'id'>
): Promise<{ success: boolean; product?: Product }> {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });
    
    if (!response.ok) {
      throw new Error('Failed to add product');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding product:', error);
    return { success: false };
  }
}

/**
 * Update a product (Admin only)
 */
export async function updateProduct(
  id: number, 
  product: Partial<Product>
): Promise<{ success: boolean; product?: Product }> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update product');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating product:', error);
    return { success: false };
  }
}

/**
 * Delete a product (Admin only)
 */
export async function deleteProduct(id: number): Promise<{ success: boolean }> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete product');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting product:', error);
    return { success: false };
  }
}