export interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface FakeStoreCategory {
  name: string;
  displayName: string;
}

const API_BASE_URL = 'https://fakestoreapi.com';

export const api = {
  // Get all products
  async getProducts(): Promise<FakeStoreProduct[]> {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return response.json();
  },

  // Get single product by ID
  async getProduct(id: string): Promise<FakeStoreProduct> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
    return response.json();
  },

  // Get all categories
  async getCategories(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    return response.json();
  },

  // Get products by category
  async getProductsByCategory(category: string): Promise<FakeStoreProduct[]> {
    const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products by category');
    }
    return response.json();
  },

  // Get limited number of products
  async getLimitedProducts(limit: number): Promise<FakeStoreProduct[]> {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch limited products');
    }
    return response.json();
  }
};
