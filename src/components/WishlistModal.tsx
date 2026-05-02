"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, X, ShoppingCart } from "lucide-react";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import { useCartStore } from "@/hooks/useCartStore";

const WishlistModal = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleAddToCart = (item: any) => {
    addItem(item);
  };

  if (items.length === 0) {
    return (
      <div className="w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-4 z-20">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5" />
          <h2 className="text-xl font-semibold">Wishlist</h2>
        </div>
        <div className="text-gray-500">Your wishlist is empty</div>
      </div>
    );
  }

  return (
    <div className="w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-6 z-20 max-w-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-semibold">Wishlist</h2>
          <span className="text-sm text-gray-500">({items.length} items)</span>
        </div>
        <button onClick={clearWishlist} className="text-gray-500 hover:text-gray-700">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Wishlist Items */}
      <div className="flex flex-col gap-4 max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div className="flex gap-4" key={item.id}>
            <div className="relative w-16 h-16 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-md"
                sizes="64px"
              />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-sm">{item.name}</h3>
                <p className="text-gray-600">${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleAddToCart(item)}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <Link
          href="/wishlist"
          className="w-full rounded-md py-3 px-4 ring-1 ring-gray-300 hover:bg-gray-50 text-center block"
        >
          View Full Wishlist
        </Link>
      </div>
    </div>
  );
};

export default WishlistModal;
