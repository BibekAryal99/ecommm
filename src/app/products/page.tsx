"use client";

import Link from "next/link";
import LazyImage from "@/components/LazyImage";
import { ShoppingCart, Loader2, Grid, List, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import { api } from "@/lib/api";
import { convertFakeStoreProduct, Product } from "@/types/product";
import { useState, useEffect, useMemo, useCallback } from "react";

export default function ProductsPage() {
  const { addItem } = useCartStore();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const fakeProducts = await api.getProducts();
        const convertedProducts = fakeProducts.map(convertFakeStoreProduct);
        setProducts(convertedProducts);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    const firstVariant = product.variants[0];
    if (!firstVariant) return;
    
    addItem({
      id: firstVariant.id,
      name: `${product.name} - ${firstVariant.color}`,
      price: firstVariant.price,
      image: firstVariant.images[0] || '',
      description: product.description,
    });
  }, [addItem]);

  const handleToggleWishlist = useCallback((product: Product) => {
    const firstVariant = product.variants[0];
    if (!firstVariant) return;
    
    const wishlistItem = {
      id: firstVariant.id,
      name: `${product.name} - ${firstVariant.color}`,
      price: firstVariant.price,
      image: firstVariant.images[0] || '',
      description: product.description,
    };
    
    if (isInWishlist(firstVariant.id)) {
      removeFromWishlist(firstVariant.id);
    } else {
      addToWishlist(wishlistItem);
    }
  }, [addToWishlist, removeFromWishlist, isInWishlist]);

  // Pagination logic
  const { currentProducts, totalPages, startIndex, endIndex } = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const currentProducts = products.slice(startIndex, endIndex);
    const totalPages = Math.ceil(products.length / productsPerPage);
    
    return {
      currentProducts,
      totalPages,
      startIndex: startIndex + 1,
      endIndex: Math.min(endIndex, products.length)
    };
  }, [products, currentPage, productsPerPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Products</h1>
            <p className="text-gray-600">Discover our curated collection of premium items</p>
            <p className="text-sm text-gray-500 mt-1">
              Showing {startIndex}-{endIndex} of {products.length} products
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className={viewMode === "grid" 
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          : "space-y-4"
        }>
          {currentProducts.map((product) => (
            <div key={product.id} className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow ${
              viewMode === "list" ? "flex gap-4" : ""
            }`}>
              <Link href={`/products/${product.id}`}>
                <div className={`relative ${
                  viewMode === "grid" ? "h-48 w-full" : "w-32 h-32 flex-shrink-0"
                }`}>
                  <LazyImage
                    src={product.variants[0]?.images[0] || ''}
                    alt={product.name}
                    fill
                    sizes={viewMode === "grid" ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" : "128px"}
                    className="object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleToggleWishlist(product);
                    }}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        isInWishlist(product.variants[0]?.id) 
                          ? "fill-red-500 text-red-500" 
                          : "text-gray-600 hover:text-red-500"
                      }`}
                    />
                  </button>
                </div>
              </Link>
              
              <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                <Link href={`/products/${product.id}`}>
                  <h3 className={`font-semibold text-gray-900 hover:text-blue-600 transition-colors ${
                    viewMode === "list" ? "text-lg" : "text-lg"
                  }`}>
                    {product.name}
                  </h3>
                </Link>
                
                <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                <p className={`font-bold text-gray-900 mb-4 ${
                  viewMode === "list" ? "text-xl" : "text-2xl"
                }`}>${product.basePrice}</p>
                
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
