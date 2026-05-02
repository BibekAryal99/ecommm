export interface ProductVariant {
  id: string;
  color: string;
  colorCode: string;
  images: string[];
  size?: string;
  price: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  basePrice: number;
  description: string;
  category: string;
  variants: ProductVariant[];
  availableColors: { name: string; code: string }[];
  availableSizes?: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    basePrice: 79.99,
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.",
    category: "Electronics",
    availableColors: [
      { name: "Black", code: "#000000" },
      { name: "Silver", code: "#C0C0C0" },
      { name: "Blue", code: "#0000FF" }
    ],
    variants: [
      {
        id: "1-black",
        color: "Black",
        colorCode: "#000000",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop"
        ],
        price: 79.99,
        inStock: true
      },
      {
        id: "1-silver",
        color: "Silver",
        colorCode: "#C0C0C0",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop"
        ],
        price: 89.99,
        inStock: true
      },
      {
        id: "1-blue",
        color: "Blue",
        colorCode: "#0000FF",
        images: [
          "https://unsplash.com/photos/a-pair-of-headphones-laying-in-the-grass-3vdOy66U8KI"
        ],
        price: 79.99,
        inStock: true
      }
    ],
    inStock: true
  },
  {
    id: "2",
    name: "Running Shoes",
    basePrice: 89.99,
    description: "Lightweight and comfortable running shoes with advanced cushioning technology.",
    category: "Footwear",
    availableColors: [
      { name: "Black", code: "#000000" },
      { name: "White", code: "#FFFFFF" },
      { name: "Red", code: "#FF0000" }
    ],
    availableSizes: ["7", "8", "9", "10", "11"],
    variants: [
      {
        id: "2-black-7",
        color: "Black",
        colorCode: "#000000",
        size: "7",
        images: [
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop"
        ],
        price: 89.99,
        inStock: true
      },
      {
        id: "2-black-8",
        color: "Black",
        colorCode: "#000000",
        size: "8",
        images: [
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop"
        ],
        price: 89.99,
        inStock: true
      },
      {
        id: "2-white-9",
        color: "White",
        colorCode: "#FFFFFF",
        size: "9",
        images: [
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop"
        ],
        price: 89.99,
        inStock: true
      },
      {
        id: "2-red-10",
        color: "Red",
        colorCode: "#FF0000",
        size: "10",
        images: [
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop"
        ],
        price: 99.99,
        inStock: true
      }
    ],
    inStock: true
  },
  {
    id: "3",
    name: "Leather Backpack",
    basePrice: 129.99,
    description: "Genuine leather backpack with laptop compartment and multiple pockets for organization.",
    category: "Accessories",
    availableColors: [
      { name: "Brown", code: "#8B4513" },
      { name: "Black", code: "#000000" }
    ],
    variants: [
      {
        id: "3-brown",
        color: "Brown",
        colorCode: "#8B4513",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop"
        ],
        price: 129.99,
        inStock: true
      },
      {
        id: "3-black",
        color: "Black",
        colorCode: "#000000",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop"
        ],
        price: 139.99,
        inStock: true
      }
    ],
    inStock: true
  }
];
