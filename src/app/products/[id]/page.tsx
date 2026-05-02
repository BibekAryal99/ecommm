"use client";

import { use } from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShoppingCart, ArrowLeft, Loader2 } from "lucide-react";
import { useCartStore } from "@/hooks/useCartStore";
import { api } from "@/lib/api";
import { convertFakeStoreProduct, Product } from "@/types/product";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { addItem } = useCartStore();
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const fakeProduct = await api.getProduct(id);
        const convertedProduct = convertFakeStoreProduct(fakeProduct);
        setProduct(convertedProduct);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Initialize selections after product is loaded
  useEffect(() => {
    if (product && product.availableColors.length > 0 && !selectedColor) {
      setSelectedColor(product.availableColors[0].name);
    }
    if (product && product.availableSizes && product.availableSizes.length > 0 && !selectedSize) {
      setSelectedSize(product.availableSizes[0]);
    }
  }, [product, selectedColor, selectedSize]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Product not found'}</p>
          <Link href="/products" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Find current variant based on selections
  const currentVariant = product.variants.find(
    (variant: any) => variant.color === selectedColor && 
    (!product.availableSizes?.length || variant.size === selectedSize || (!variant.size && !selectedSize))
  );

  // Fallback to first variant of selected color if no exact match found
  const fallbackVariant = currentVariant || product.variants.find((v: any) => v.color === selectedColor) || product.variants[0];

  // Get images for current selection
  const currentImages = fallbackVariant?.images || product.variants[0]?.images || [];

  const handleAddToCart = () => {
    const variantToAdd = currentVariant || fallbackVariant;
    if (!variantToAdd) return;
    
    addItem({
      id: variantToAdd.id,
      name: `${product.name} - ${selectedColor}${selectedSize ? ` - Size ${selectedSize}` : ''}`,
      price: variantToAdd.price,
      image: currentImages[0],
      description: product.description,
    });
  };

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    setSelectedImageIndex(0); // Reset to first image when color changes
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          href="/products" 
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative h-96 lg:h-full">
                {currentImages[selectedImageIndex] && (
                  <Image
                    src={currentImages[selectedImageIndex]}
                    alt={`${product.name} - ${selectedColor}`}
                    fill
                    className="object-cover rounded-lg"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                )}
              </div>
              
              {/* Thumbnail Gallery */}
              {currentImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {currentImages.map((image: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index 
                          ? 'border-blue-500' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - View ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="p-8">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
              
              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  ${fallbackVariant?.price || product.basePrice}
                </span>
                {fallbackVariant && fallbackVariant.price !== product.basePrice && (
                  <span className="ml-2 text-sm text-gray-500 line-through">
                    ${product.basePrice}
                  </span>
                )}
              </div>

              {/* Color Selection */}
              {product.availableColors && product.availableColors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Color: {selectedColor || 'Select a color'}</h3>
                  <div className="flex gap-2">
                    {product.availableColors.map((color: any) => (
                      <button
                        key={color.name}
                        onClick={() => handleColorChange(color.name)}
                        className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor === color.name 
                            ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-900' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: color.code }}
                        title={color.name}
                      >
                        {selectedColor === color.name && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.availableSizes && product.availableSizes.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Size: {selectedSize || 'Select a size'}</h3>
                  <div className="flex gap-2">
                    {(product.availableSizes || []).map((size: any) => {
                      const isAvailable = product.variants.some(
                        (variant: any) => variant.color === selectedColor && variant.size === size && variant.inStock
                      );
                      return (
                        <button
                          key={size}
                          onClick={() => isAvailable && handleSizeChange(size)}
                          disabled={!isAvailable}
                          className={`px-4 py-2 rounded-md border transition-colors ${
                            selectedSize === size
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : isAvailable
                              ? 'border-gray-300 hover:border-gray-400'
                              : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <div className="mb-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  fallbackVariant?.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {fallbackVariant?.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!fallbackVariant?.inStock}
                className={`w-full py-3 px-6 rounded-md font-medium transition-colors flex items-center justify-center gap-2 ${
                  fallbackVariant?.inStock
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {fallbackVariant?.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Product Details</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Premium quality materials</li>
                  <li>• Fast and reliable shipping</li>
                  <li>• 30-day return policy</li>
                  <li>• Customer support available</li>
                  {selectedColor && <li>• Color: {selectedColor}</li>}
                  {selectedSize && <li>• Size: {selectedSize}</li>}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
