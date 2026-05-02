"use client";

import Image from "next/image";
import Link from "next/link";
import { api } from "@/lib/api";
import { convertFakeStoreProduct, Product } from "@/types/product";
import { useState, useEffect } from "react";
import Pagination from "./Pagination";

const PRODUCT_PER_PAGE = 8;

const ProductList = ({
  categoryId,
  limit,
  searchParams,
}: {
  categoryId: string;
  limit?: number;
  searchParams?: {
    sort?: string;
    min?: number;
    max?: number;
    page?: string;
  };
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  // Filter products based on category and search params
  const filteredProducts = products.filter((product: Product) => {
    // Filter by category (categoryId)
    if (categoryId && categoryId !== "all") {
      if (product.category.toLowerCase() !== categoryId.toLowerCase()) {
        return false;
      }
    }
    
    // Filter by price range
    if (searchParams?.min && product.basePrice < searchParams.min) {
      return false;
    }
    if (searchParams?.max && product.basePrice > searchParams.max) {
      return false;
    }
    
    return true;
  });

  // Sort products
  if (searchParams?.sort) {
    const [sortType, sortBy] = searchParams.sort.split(" ");
    
    filteredProducts.sort((a: Product, b: Product) => {
      if (sortBy === "name") {
        return sortType === "asc" 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      if (sortBy === "price") {
        return sortType === "asc" 
          ? a.basePrice - b.basePrice
          : b.basePrice - a.basePrice;
      }
      return 0;
    });
  }

  // Pagination
  const currentPage = searchParams?.page ? parseInt(searchParams.page) : 0;
  const startIndex = currentPage * (limit || PRODUCT_PER_PAGE);
  const endIndex = startIndex + (limit || PRODUCT_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  const totalPages = Math.ceil(filteredProducts.length / (limit || PRODUCT_PER_PAGE));
  const hasPrev = currentPage > 0;
  const hasNext = currentPage < totalPages - 1;

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-12">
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
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      {paginatedProducts.map((product: Product) => (
        <Link
          href={`/products/${product.id}`}
          className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
          key={product.id}
        >
          <div className="relative w-full h-80">
            <Image
              src={product.variants[0]?.images[0] || ''}
              alt={product.name}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
            />
            <Image
              src={product.variants[0]?.images[0] || ''}
              alt={product.name}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md"
            />
          </div>
          <div className="flex justify-between">
            <span className="font-medium">{product.name}</span>
            <span className="font-semibold">${product.basePrice.toFixed(2)}</span>
          </div>
          <div className="text-sm text-gray-500">
            {product.description}
          </div>
          <button className="rounded-2xl ring-1 ring-lama text-lama w-max py-2 px-4 text-xs hover:bg-lama hover:text-white">
            Add to Cart
          </button>
        </Link>
      ))}
      {(searchParams?.sort || searchParams?.min || searchParams?.max) && (
        <Pagination
          currentPage={currentPage}
          hasPrev={hasPrev}
          hasNext={hasNext}
        />
      )}
    </div>
  );
};

export default ProductList;
