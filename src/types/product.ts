import { FakeStoreProduct } from '@/lib/api';

export interface ProductVariant {
  id: string;
  color: string;
  colorCode: string;
  size?: string;
  images: string[];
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

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  quantity: number;
}

export interface OrderDetails {
  orderId: string;
  items: CartItem[];
  total: number;
  timestamp: number;
}

// Helper function to convert FakeStoreAPI product to our Product format
export function convertFakeStoreProduct(fakeProduct: FakeStoreProduct): Product {
  // Generate some mock variants for demonstration
  const colors = [
    { name: "Black", code: "#000000" },
    { name: "White", code: "#FFFFFF" },
    { name: "Blue", code: "#0000FF" },
    { name: "Red", code: "#FF0000" },
    { name: "Green", code: "#00FF00" }
  ];

  const sizes = ["S", "M", "L", "XL"];
  
  // Select random colors for this product
  const availableColors = colors.slice(0, Math.floor(Math.random() * 3) + 2);
  
  // Determine if this product should have sizes (50% chance)
  const hasSizes = Math.random() > 0.5;
  const availableSizes = hasSizes ? sizes.slice(0, Math.floor(Math.random() * 3) + 2) : undefined;

  // Generate variants
  const variants: ProductVariant[] = [];
  
  availableColors.forEach((color, colorIndex) => {
    if (hasSizes) {
      // Create variants for each size
      availableSizes!.forEach((size, sizeIndex) => {
        const variantId = `${fakeProduct.id}-${color.name.toLowerCase()}-${size}`;
        const priceVariation = (Math.random() - 0.5) * 20; // ±$10 variation
        variants.push({
          id: variantId,
          color: color.name,
          colorCode: color.code,
          size: size,
          images: [fakeProduct.image], // Use the main image
          price: Math.round(Math.max(1, fakeProduct.price + priceVariation) * 100) / 100, // Round to 2 decimal places
          inStock: Math.random() > 0.1 // 90% chance to be in stock
        });
      });
    } else {
      // Create single variant for this color
      const variantId = `${fakeProduct.id}-${color.name.toLowerCase()}`;
      const priceVariation = (Math.random() - 0.5) * 20;
      variants.push({
        id: variantId,
        color: color.name,
        colorCode: color.code,
        images: [fakeProduct.image],
        price: Math.round(Math.max(1, fakeProduct.price + priceVariation) * 100) / 100, // Round to 2 decimal places
        inStock: Math.random() > 0.1
      });
    }
  });

  return {
    id: fakeProduct.id.toString(),
    name: fakeProduct.title,
    basePrice: Math.round(fakeProduct.price * 100) / 100, // Round to 2 decimal places
    description: fakeProduct.description,
    category: fakeProduct.category,
    variants,
    availableColors,
    availableSizes,
    inStock: variants.some(v => v.inStock)
  };
}
